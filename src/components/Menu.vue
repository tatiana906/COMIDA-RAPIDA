<template>
  <div class="menu-container">
    <div class="menu-header">
      <h1 class="menu-titulo">Nuestro <span>Menú</span></h1>
      <p class="menu-subtitulo">Descubre nuestras deliciosas categorías de comida</p>
    </div>

    <div class="categorias-grid">
      <Card 
        v-for="categoria in categorias" 
        :producto="categoria"
        texto-boton="Ver más"
        @add-to-cart="navegarCategoria"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Card from './Card.vue'

const router = useRouter()

const categorias= ref([
        {
          nombre: 'Hamburguesas',
          descripcion: 'Disfruta de nuestras hamburguesas artesanales, preparadas con ingredientes frescos y de alta calidad. Perfectas para satisfacer todos los gustos, desde las opciones clásicas hasta las más especiales y cargadas de sabor.',
          imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&crop=center',
          ruta: '/hamburguesas'
        },
        {
          nombre: 'Perros & Salchipapas',
          descripcion: 'Disfruta de nuestras irresistibles combinaciones de salchipapas y perros calientes, preparados con los mejores ingredientes, salsas caseras y mucho sabor. ¡Perfectos para compartir o darte un gusto único!',
          imagen: 'https://tse4.mm.bing.net/th/id/OIP.OhiQkRYLltcG8UWcFm6OJQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
          ruta: '/perros-salchipapas'
        },
        {
          nombre: 'Comidas Extras',
          descripcion: 'Explora nuestra variedad de comidas extras para deleitar tu paladar. Desde platos reconfortantes hasta opciones más exóticas, encontrarás algo para cada preferencia. Disfruta de una experiencia culinaria única y deliciosa.',
          imagen: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop&crop=center',
          ruta: '/comidas-extras'
        },
        {
          nombre: 'Bebidas',
          descripcion: 'Refresca tu día con nuestras bebidas frías y deliciosas. Desde gaseosas clásicas hasta jugos naturales y opciones para todos los gustos. ¡El complemento perfecto para cualquier antojo!',
          imagen: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop&crop=center',
          ruta: '/bebidas'
        }
      ])
function navegarCategoria(categoria) {
  router.push(categoria.ruta)
  console.log('Navegando a:', categoria.nombre)
}
</script>

<style scoped>
.menu-container {
  background: linear-gradient(135deg, #FF6B35, #F7931E, #FF6B35);
  min-height: 100vh;
  padding: 2rem 1rem;
  font-family: 'Poppins', sans-serif;
}

.menu-header {
  text-align: center;
  margin-bottom: 3rem;
}

.menu-titulo {
  font-size: 3rem;
  font-weight: 700;
  color: #FFEB3B;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  margin-bottom: 1rem;
}

.menu-titulo span {
  color: #E91E63;
}

.menu-subtitulo {
  font-size: 1.2rem;
  color: rgba(255,255,255,0.9);
  font-weight: 300;
  max-width: 600px;
  margin: 0 auto;
}

.categorias-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Sobrescribir estilos del Card para el menú */
:deep(.container) {
  width: 100%;
}

:deep(.tarjeta) {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255,255,255,0.3);
  transform: scale(1);
  transition: all 0.3s ease;
}

:deep(.tarjeta:hover) {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
  border-color: #FFEB3B;
}

:deep(.imagen) {
  height: 200px;
  border-radius: 8px 8px 0 0;
}

:deep(.info h4) {
  color: #FF6B35;
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

:deep(.descripcion) {
  color: #555;
  margin-bottom: 1rem;
}

:deep(.precio) {
  color: #E91E63;
  font-size: 1.3rem;
  margin-bottom: 1rem;
}

:deep(.boton-agregar) {
  background: linear-gradient(135deg, #E91E63, #FF5722);
  border-radius: 25px;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);
  transition: all 0.3s ease;
}

:deep(.boton-agregar:hover) {
  background: linear-gradient(135deg, #C2185B, #E64A19);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(233, 30, 99, 0.4);
}

/* Responsive */
@media (max-width: 768px) {
  .menu-titulo {
    font-size: 2.2rem;
  }
  
  .categorias-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  :deep(.imagen) {
    height: 180px;
  }
}

@media (max-width: 480px) {
  .menu-container {
    padding: 1rem 0.5rem;
  }
  
  .menu-titulo {
    font-size: 1.8rem;
  }
  
  .menu-subtitulo {
    font-size: 1rem;
  }
}
</style>