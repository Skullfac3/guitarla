import { useState, useEffect } from 'react'

/**
 * Hook para manejar el tema (dark/light).
 * - Lee la preferencia guardada en localStorage al iniciar.
 * - Si no hay preferencia guardada, usa la del sistema operativo.
 * - Cada vez que cambia el tema, actualiza el atributo data-theme en <html>
 *   y persiste el valor en localStorage.
 */
export const useTheme = () => {
  // Función para obtener el tema inicial
  const getInitialTheme = () => {
    // 1. Revisar si el usuario ya eligió un tema antes
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
    // 2. Si no, usar la preferencia del sistema
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
    return prefersLight ? 'light' : 'dark'
  }

  const [theme, setTheme] = useState(getInitialTheme)

  // Cada vez que cambia el tema, lo aplicamos al <html> y lo guardamos
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Función para alternar entre dark y light
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
