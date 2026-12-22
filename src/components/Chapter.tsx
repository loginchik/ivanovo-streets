import type {ReactElement, ReactNode} from "react";


export function Chapter({children, title = undefined}: {children: ReactNode, title?: string | undefined}): ReactElement {
    return (
        <section className={"chapter"}>
            {title && (<h2>{title}</h2>)}
            {children}
        </section>
    )
}

export function ArticleBlock({children}: {children: ReactNode}) {
    return (
        <article className={"text-block"}>
            {children}
        </article>
    )
}

export function MapBoxContainer({title = undefined, children}: {title?: string, children: ReactNode}) {
    return (
        <section className={"map-box-container"}>
            {title && (<h3 className={"map-title"}>{title}</h3>)}
            {children}
        </section>
    )
}