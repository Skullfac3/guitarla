import { useState, useRef, useEffect } from 'react'

export default function Header({
    cart = [],
    removeFromCart = () => {},
    increaseQuantity = () => {},
    decreaseQuantity = () => {},
    clearCart = () => {},
    isEmpty = true,
    cartTotal = 0,
    theme = 'dark',
    toggleTheme = () => {}
}) {

    const [cartOpen, setCartOpen] = useState(false)
    const cartRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (cartRef.current && !cartRef.current.contains(e.target)) {
                setCartOpen(false)
            }
        }
        if (cartOpen) document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [cartOpen])

    const totalItems = cart.reduce((sum, g) => sum + (g.quantity || 0), 0)

    return (
        <header className="header">
            <div className="container-xl">
                <div className="header-top">
                    <a href="/" className="header-logo">
                        <img src="/img/logo.svg" alt="GuitarLA logo" />
                    </a>

                    <div className="header-actions">
                        <button
                            type="button"
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
                        >
                            {theme === 'dark' ? (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="4"/>
                                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                                </svg>
                            )}
                        </button>

                        <div className="cart-wrapper" ref={cartRef}>
                            <button
                                type="button"
                                className="cart-button"
                                onClick={() => setCartOpen(prev => !prev)}
                                aria-label="Ver carrito"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="21" r="1"/>
                                    <circle cx="20" cy="21" r="1"/>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                                </svg>
                                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                            </button>

                            {cartOpen && (
                                <>
                                    <div className="cart-backdrop" onClick={() => setCartOpen(false)} />
                                    <div className="cart-dropdown">
                                        {isEmpty ? (
                                            <p className="empty">Tu carrito está vacío</p>
                                        ) : (
                                            <>
                                                <table className="cart-table">
                                                    <thead>
                                                        <tr>
                                                            <th></th>
                                                            <th>Nombre</th>
                                                            <th>Precio</th>
                                                            <th>Cant.</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {cart.map(g => (
                                                            <tr key={g.id}>
                                                                <td>
                                                                    <img src={`/img/${g.image}.jpg`} alt={g.name} />
                                                                </td>
                                                                <td>{g.name}</td>
                                                                <td>${g.price}</td>
                                                                <td>
                                                                    <div className="qty-controls">
                                                                        <button className="btn-qty" onClick={() => decreaseQuantity(g.id)}>-</button>
                                                                        <span>{g.quantity}</span>
                                                                        <button className="btn-qty" onClick={() => increaseQuantity(g.id)}>+</button>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <button className="btn-remove" onClick={() => removeFromCart(g.id)}>x</button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                                <div className="cart-total">
                                                    <div className="label">Total</div>
                                                    <div className="amount">${cartTotal}</div>
                                                </div>
                                                <div className="mt-3 d-flex justify-content-end gap-4">
                                                    <button className="btn btn-outline" onClick={clearCart}>Vaciar</button>
                                                    <button className="btn btn-dark">Pagar</button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
                  