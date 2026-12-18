import './A.css'

export type AProps = React.ComponentPropsWithRef<'a'>

export function A(props: AProps) {
    return (
        <a
            {...props}
            className={`a ${props.className || ''}`}
            />
    )
}