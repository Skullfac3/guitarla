import {useState, useEffect, useMemo} from "react"
import { db } from '../data/db'

export const useCart = () => {

    // Función para obtener el carrito del localStorage o retornar un array vacío si no existe   
      const initialCart = () => {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart ? JSON.parse(localStorageCart) : []
      }
      // State para almacenar las guitarras
      // todos los hooks deben ir al inicio del componente
      // la regla es que no pueden ir dentro de condicionales, ciclos o funciones anidadas
    
      // data es el estado que contiene las guitarras
      const [data] = useState(db)
      // cart es el estado que contiene las guitarras agregadas al carrito
      const [cart, setCart] = useState(initialCart)
    
      useEffect(() => {
        // Obtener el carrito del localStorage al cargar la aplicación
        localStorage.setItem('cart', JSON.stringify(cart))
      }, [cart])
    
      function addToCart(item){
        // Verificar si el item ya existe en el carrito
        const itemExists = cart.findIndex( guitar => guitar.id === item.id)
        if(itemExists >= 0){ // Ya existe en el carrito
            if(cart[itemExists].quantity >= 10) return
            const updatedCart = [...cart]
            updatedCart[itemExists].quantity++
            setCart(updatedCart)
        } else{
            item.quantity = 1
            setCart(prevCart => [...cart, item])
        }
      }
    
      // Función para eliminar un item del carrito
      function removeFromCart(id){
        setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
      }
    
      // Función para incrementar la cantidad de un item en el carrito
      function increaseQuantity(id){
        const updatedCart = cart.map(item =>{
            if(item.id === id && item.quantity < 10){
                return{
                    ...item,
                    quantity: item.quantity + 1
                }
            }
            return item
        })
        setCart(updatedCart)
      }
    
      // Funcion para decrementar la cantidad de un item en el carrito
      function decreaseQuantity(id){
        const updatedCart = cart.map(item =>{
            if(item.id === id && item.quantity > 1){
                return{
                    ...item,
                    quantity: item.quantity - 1
                }
            }
            return item
        })
        setCart(updatedCart)
      }
      // funcion para vaciar el carrito
      function clearCart(e){
        setCart([])
      }

    // State Derivado 
    const isEmpty = useMemo(() => cart.length === 0, [cart])
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity *
    item.price), 0), [cart])

    return{
        data,
        cart,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        increaseQuantity,
        clearCart,
        isEmpty,
        cartTotal
    }
}