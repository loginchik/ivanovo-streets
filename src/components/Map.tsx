import {MapContainer, TileLayer, ZoomControl} from "react-leaflet";
import {type LatLngBoundsExpression, type LatLngExpression} from "leaflet";
import type {ReactNode} from "react";


export function Map({center, zoom, children, bounds}: {center: LatLngExpression, zoom: number, children: ReactNode, bounds: LatLngBoundsExpression}) {
    return (
    <div className={"leaflet-map-wrapper"}>
        <MapContainer
            center={center || [56.999811, 40.972984]}
            zoom={zoom || 13} minZoom={12} maxZoom={17}
            scrollWheelZoom={false} zoomControl={false}
            maxBounds={bounds} maxBoundsViscosity={0.0}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png?key=cb1_4x87_1_93cd9d338c79baf29367e75b"
            />
            <ZoomControl position={"topright"} />
            {children}
        </MapContainer>
    </div>
    )
}
