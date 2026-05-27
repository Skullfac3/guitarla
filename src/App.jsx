import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { useCart } from './hooks/useCart'
import { useTheme } from './hooks/useTheme'

function App() {

    const {
        data, cart, addToCart, removeFromCart,
        decreaseQuantity, increaseQuantity,
        clearCart, isEmpty, cartTotal
    } = useCart()

    const { theme, toggleTheme } = useTheme()

    return (
        <>
            <Header
                cart={cart}
                removeFromCart={removeFromCart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                clearCart={clearCart}
                isEmpty={isEmpty}
                cartTotal={cartTotal}
                theme={theme}
                toggleTheme={toggleTheme}
            />

            <main className="collection">
                <div className="container-xl">
                    <h2>Nuestra <span>Colección</span></h2>
                    <p className="subtitle">
                        Doce guitarras únicas inspiradas en los músicos que cambiaron la historia.
                    </p>

                    <div className="row">
                        {data.map((guitar) => (
                            <Guitar
                                key={guitar.id}
                                guitar={guitar}
                                addToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>
            </main>

            <footer className="footer">
                <div className="container-xl footer-inner">
                    <p>GuitarLA — Diseño & Desarrollo <span>2026</span></p>
                    <button
                        className="icon-btn scroll-top"
                        onClick={() => window.scrollTo({top:0, behavior: 'smooth'})}
                        aria-label="Ir al inicio"
                    >
                        <span aria-hidden="true">↑</span>
                    </button>
                </div>
            </footer>
        </>
    )
}

export default App