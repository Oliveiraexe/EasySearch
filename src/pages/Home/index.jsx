import { useState } from 'react'
import viteLogo from '/vite.svg'
import Kabum from '../../assets/kabum-logo.svg'
import MercadoLivre from '../../assets/mercadolibre.svg'
import './style.css'

function Home() {
  
  return (


    <>
      <header>

        <div className="Title">

          <i className="bi bi-display"></i>

          <p>EasySearch</p>

        </div>

        <nav className="nav_btns">

          <ul className="nav_btns_list">
            <li>Home</li>
            <li>Search Results</li>
            <li>Price Comparison</li>
          </ul>

        </nav>

      </header>

      <main>

        <div className='content_input'>

          <input type="text" placeholder='Digite o componete que deseja aqui...' name='input' id='input_principal'/>

        </div>

        <div className='content_cards'> 

          <div className='content_cards_card' id='amazon'>
            <i className="bi bi-amazon"></i>
            <p>Amazon</p>
          </div>

          <div className='content_cards_card' id='mercado-livre'>
            
            <p>Mercado Livre</p>
          </div>

          <div className='content_cards_card' id='kabum'>
            
            <p>Kabum</p>
          </div>

          <div className='content_cards_card' id='terabyte'>
            <p>TeraByte</p>
          </div>

          <div className='content_cards_card' id='shopee'>
            <p>Shopee</p>
          </div>

        </div>

      </main>
    </>
    

  )
}

export default Home
