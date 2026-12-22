import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';

type LatLngTuple = [number, number];

export interface RotatedImageOverlayProps {
    url: string;
    topLeft: LatLngTuple;
    topRight: LatLngTuple;
    bottomLeft: LatLngTuple;
    opacity?: number;
    zIndex?: number;
    interactive?: boolean;
}

export function RotatedImageOverlay({
                                        url,
                                        topLeft,
                                        topRight,
                                        bottomLeft,
                                        opacity = 1,
                                        zIndex = 1,
                                        interactive = false,
                                    }: RotatedImageOverlayProps) {
    const map = useMap();
    const imgRef = useRef<HTMLImageElement | null>(null);
    const cornersRef = useRef({ topLeft, topRight, bottomLeft });

    cornersRef.current = { topLeft, topRight, bottomLeft };

    const updateTransform = () => {
        const img = imgRef.current;
        if (!img) return;

        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) return;

        const { topLeft: tlCoord, topRight: trCoord, bottomLeft: blCoord } =
            cornersRef.current;

        const tl = map.latLngToLayerPoint(tlCoord);
        const tr = map.latLngToLayerPoint(trCoord);
        const bl = map.latLngToLayerPoint(blCoord);

        // Affine transform mapping (0,0)->tl, (w,0)->tr, and (0,h)->bl
        const a = (tr.x - tl.x) / w;
        const b = (tr.y - tl.y) / w;
        const c = (bl.x - tl.x) / h;
        const d = (bl.y - tl.y) / h;

        img.style.width = `${w}px`;
        img.style.height = `${h}px`;
        img.style.transform = `matrix(${a}, ${b}, ${c}, ${d}, ${tl.x}, ${tl.y})`;
    };

    useEffect(() => {
        const pane = map.getPane('overlayPane');
        if (!pane) return;

        const img = document.createElement('img');
        img.src = url;
        img.alt = '';
        img.draggable = false;
        img.style.position = 'absolute';
        img.style.top = '0';
        img.style.left = '0';
        img.style.maxWidth = 'none';
        img.style.maxHeight = 'none';
        img.style.transformOrigin = '0 0';
        img.style.userSelect = 'none';
        img.style.opacity = String(opacity);
        img.style.zIndex = String(zIndex);
        img.style.pointerEvents = interactive ? 'auto' : 'none';

        img.addEventListener('load', updateTransform);
        pane.appendChild(img);
        imgRef.current = img;

        if (img.complete) {
            updateTransform();
        }

        map.on('move zoom viewreset resize', updateTransform);

        return () => {
            map.off('move zoom viewreset resize', updateTransform);
            img.removeEventListener('load', updateTransform);
            img.remove();
            imgRef.current = null;
        };
    }, [map, url]);

    useEffect(() => {
        updateTransform();
    }, [
        topLeft[0],
        topLeft[1],
        topRight[0],
        topRight[1],
        bottomLeft[0],
        bottomLeft[1],
    ]);

    useEffect(() => {
        const img = imgRef.current;
        if (!img) return;
        img.style.opacity = String(opacity);
        img.style.zIndex = String(zIndex);
        img.style.pointerEvents = interactive ? 'auto' : 'none';
    }, [opacity, zIndex, interactive]);

    return null;
}
