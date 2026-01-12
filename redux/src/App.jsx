import React from 'react'
import { Provider } from 'react-redux'
import { store } from './store/Store'
import Crud from './Components/Crud'

export default function App() {
  return (
    <div>
      <Provider store={store}>
        <Crud/>
      </Provider>
    </div>
  )
}
