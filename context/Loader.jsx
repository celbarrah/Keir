"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

const LoaderContext = createContext()

export function LoaderProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true) // start loader as true

  useEffect(() => {
    // This runs only on client
    const timer = setTimeout(() => setIsLoading(false), 1500) // optional delay for effect
    return () => clearTimeout(timer)
  }, [])

  return (
    <LoaderContext.Provider value={{ isLoading }}>
      {children}
    </LoaderContext.Provider>
  )
}

export const useLoader = () => useContext(LoaderContext)