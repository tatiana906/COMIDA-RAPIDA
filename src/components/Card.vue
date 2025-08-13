<template>
  <div class="container">
    <button class="boton-volver" @click="volverPagina">⬅ Volver</button>

    <div class="tarjeta" @click="verDetalles">
      <img :src="producto.imagen" :alt="producto.nombre" class="imagen" />
    
      <div class="info">
        <h4>{{ producto.nombre }}</h4>
        <p class="descripcion">{{ producto.descripcion }}</p>
        
        <div class="precio" v-if="producto.precio">
          ${{ Precio(producto.precio) }}
        </div>
        
        <button @click.stop="agregar" class="boton-agregar">
          {{ textoBoton }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  producto: {
    type: Object,
    required: true
  },
  textoBoton: {
    type: String,
    default: 'Agregar'
  }
})

const emit = defineEmits(['add-to-cart'])

function agregar() {
  emit('add-to-cart', props.producto)
}

function verDetalles() {
  console.log('Ver detalles de:', props.producto.nombre)
}

function Precio(precio) {
  return precio.toLocaleString('es-CO')
}

function volverPagina() {
  window.history.back()
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  position: relative;
}

.tarjeta {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.tarjeta:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.imagen {
  width: 100%;
  height: auto;
  aspect-ratio: 12/9;
  object-fit: fill;
}

.info {
  padding: 1rem;
  width: auto;
  height: auto;
  display: flex;
  flex-direction: column;
  padding-bottom: 4rem;
}

h4 {
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.descripcion {
  font-size: 0.95rem;
  color: #666;
  flex-grow: 1;
  line-height: 1.4;
}

.precio {
  font-size: 1.1rem;
  font-weight: bold;
  color: #27ae60;
  margin-top: auto;
}

.boton-agregar {
  position: absolute; 
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 0.6rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.boton-agregar:hover {
  background-color: #c0392b;
}


.boton-volver {
  position: fixed;
  top: 1rem;
  left: 1rem;
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  z-index: 1000;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.boton-volver:hover {
  background-color: #c0392b;
}
</style>
