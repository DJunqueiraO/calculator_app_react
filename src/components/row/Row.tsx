import './Row.css'

export type RowProps = React.ComponentPropsWithRef<'div'>

export function Row(props: RowProps) {
    return (
        <div
            {...props}
            className={`row ${props.className || ''}`}
            />
    )
}