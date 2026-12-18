import { A, Row } from '../Components'
import './Nav.css'

export type NavProps = React.ComponentPropsWithRef<'nav'> & {
    activePage: 'calculate' | 'annotations'
}

export function Nav({ activePage, ...props }: NavProps) {
    return (
        <nav
            {...props}
            className={`nav ${props.className || ''}`}
            >
            <Row>
                <A
                    href="#/calculate"
                    className={activePage === 'calculate' ? 'active' : undefined}
                    aria-current={activePage === 'calculate' ? 'page' : undefined}
                >Calculate</A>
                <A
                    href="#/annotations"
                    className={activePage === 'annotations' ? 'active' : undefined}
                    aria-current={activePage === 'annotations' ? 'page' : undefined}
                >Anotations</A>
            </Row>
        </nav>
    )
}