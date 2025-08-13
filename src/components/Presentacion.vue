<template>   
  <section class="presentacion-container">     
    <div class="presentacion-card">       
      <h1 class="titulo-principal">¡Bienvenidos a <span>QuickMunch</span>!</h1>       
      <p class="subtitulo">Donde la rapidez y la calidad se encuentran en cada bocado.</p>        

      <div class="destacados-grid">         
        <div class="destacado-item">           
          <div class="icono fondo-1">🍔</div>           
          <h3>Calidad Premium</h3>           
          <p>Usamos solo ingredientes frescos, seleccionados por nuestros chefs.</p>         
        </div>          

        <div class="destacado-item">           
          <div class="icono fondo-2">⏱️</div>           
          <h3>Servicio Rápido</h3>           
          <p>Tu orden lista en menos de 15 minutos. ¡Siempre a tiempo!</p>         
        </div>          

        <div class="destacado-item">           
          <div class="icono fondo-3">🚚</div>           
          <h3>Delivery Express</h3>           
          <p>Entregamos en menos de 30 minutos, directo a tu puerta.</p>         
        </div>       
      </div>        

      <router-link to="/menu" class="boton-ir-menu">Ver Menu</router-link>

      <div class="contacto-section">
        <h2 class="contacto-titulo">¡Contáctanos!</h2>
        <p class="contacto-subtitulo">Estamos aquí para servirte. Encuentra la manera más fácil de comunicarte con nosotros.</p>
        
        <div class="contacto-grid">
          <div class="contacto-item">
            <div class="contacto-icono">📍</div>
            <h4>Ubicación</h4>
            <p>Calle 85 #15-20<br>Bogotá, Colombia</p>
          </div>

          <div class="contacto-item">
            <div class="contacto-icono">📞</div>
            <h4>Teléfono</h4>
            <p>+57 301 234 5678<br>Línea de pedidos</p>
          </div>

          <div class="contacto-item">
            <div class="contacto-icono">✉️</div>
            <h4>Email</h4>
            <p>info@quickmunch.com<br>pedidos@quickmunch.com</p>
          </div>

          <div class="contacto-item">
            <div class="contacto-icono">🕐</div>
            <h4>Horarios</h4>
            <p>Lun - Dom<br>11:00 AM - 11:00 PM</p>
          </div>
        </div>
      </div>
    </div>   
  </section> 
</template>  

<script setup> 
</script>  

<style scoped> 
.presentacion-container {   
  display: flex;   
  justify-content: center;   
  background: linear-gradient(135deg, #FF6B35, #F7931E, #FF6B35);    
  min-height: 100vh;   
  color: #fff;   
  font-family: 'Poppins', sans-serif; 
}  

.presentacion-card {   
  width: 100%;   
  text-align: center; 
}  

.titulo-principal {   
  font-size: 2.5rem;   
  font-weight: 700;   
  margin-bottom: 0.5rem;   
  color: #FFEB3B; 
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}  

.titulo-principal span {   
  color: #E91E63; 
}  

.subtitulo {   
  font-size: 1.2rem;   
  font-weight: 300;   
  opacity: 0.8;   
  margin-bottom: 2rem; 
}  

.destacados-grid {   
  display: grid;   
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));   
  gap: 1.5rem;   
  margin-bottom: 2rem; 
}  

.destacado-item {   
  background: rgba(255, 255, 255, 0.15);   
  padding: 1.5rem;   
  border-radius: 15px;   
  border: 2px solid rgba(255,255,255,0.2);   
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  backdrop-filter: blur(10px);
}  

.destacado-item:hover {   
  transform: translateY(-8px);   
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
  border-color: #FFEB3B;
}  

.icono {   
  font-size: 2rem;   
  width: 55px;   
  height: 55px;   
  margin: 0 auto 1rem;   
  border-radius: 50%;   
  display: flex;   
  align-items: center;   
  justify-content: center;   
  color: #fff; 
}    

.footer-section h4 {   
  font-size: 1.3rem;   
  margin-bottom: 0.8rem;   
  color: #f5c32c; 
}  

.footer-section ul {   
  list-style: none;   
  padding: 0;   
  font-size: 0.95rem; 
}  

.footer-section li {   
  margin-bottom: 0.4rem; 
}  

.boton-ir-menu {   
  display: inline-block;   
  margin-top: 2rem;   
  padding: 1rem 2.5rem;   
  font-size: 1.1rem;   
  font-weight: 700;   
  color: #fff;   
  background: linear-gradient(135deg, #E91E63, #FF5722);   
  border-radius: 30px;   
  text-decoration: none;   
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 15px rgba(233, 30, 99, 0.4);
  text-transform: uppercase;
  letter-spacing: 1px;
}  

.boton-ir-menu:hover {   
  transform: scale(1.08) translateY(-3px);   
  box-shadow: 0 8px 25px rgba(233, 30, 99, 0.6);
}

.contacto-titulo {
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #FFEB3B;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.contacto-subtitulo {
  font-size: 1.1rem;
  font-weight: 300;
  opacity: 0.9;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.contacto-grid {
  display: flex;
  flex-direction: row-reverse; /* De derecha a izquierda */
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}


.contacto-icono {
  font-size: 2.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .contacto-titulo {
    font-size: 1.8rem;
  }
  
  .contacto-grid {
    flex-direction: column; /* En móvil vuelve a vertical */
    gap: 1.5rem;
  }
  
  .contacto-item {
    width: 100%;
    max-width: 300px;
    margin: 0 auto;
  }
}
</style>
