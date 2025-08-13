<template>
  <div class="pagina-productos">
    <div class="banner">
      <h1>Comidas Extras</h1>
      <img src="https://i.pinimg.com/736x/21/01/2e/21012e4c401b8cbfb14518744fd323aa.jpg" alt="">
    </div>

    <div class="contenedor">
      <div class="productos">
        <Card
          v-for="(comida, index) in comidas"
          :key="'comida-' + index"
          :producto="comida"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'

const comidas = ref([
  {
    nombre: 'Mazorcada',
    descripcion: 'Un plato abundante y colorido, que consiste en una base de maíz dulce desgranado mezclado con trozos de chuzos, salchichas y papas a la francesa trituradas. Todo el conjunto está cubierto con una generosa capa de queso rallado y decorado con perejil fresco picado, ofreciendo una explosión de sabores y texturas.',
    imagen: 'https://i.pinimg.com/736x/ed/1e/fe/ed1efe3ca9901772f67f73425084bd98.jpg',
    precio: 16000
  },
  {
    nombre: 'Plato Mixto',
    descripcion: 'Un abundante plato que combina sabores auténticos. Incluye una base de chips de plátano verde, cubiertos con una fresca ensalada picada de repollo, pimentones y cebolla. Se acompaña de gallo pinto, una porción de queso frito, tiras de aguacate fresco, una tortilla de harina y trozos de carne asada, cerdo o pollo.',
    imagen: 'https://www.honduras.com/wp-content/uploads/2023/05/bar-8-1536x1053.jpg',
    precio: 18000
  },
  {
    nombre: 'Molcajete de Mariscos',
    descripcion: 'Un vibrante y refrescante cóctel de mariscos presentado en un auténtico molcajete de piedra volcánica. Contiene una abundante mezcla de camarones, bañados en un jugo cítrico rojizo, mezclado con finas rodajas de cebolla morada y pepino. Todo está espolvoreado con chile en polvo para un toque picante, ideal como entrada marina',
    imagen: 'https://i.pinimg.com/originals/c5/44/76/c54476a6e1379159c3fdd4a34022dafe.jpg',
    precio: 22000
  },
  {
    nombre: 'Langosta Caribeña a la Plancha',
    descripcion: 'Una impresionante langosta entera, cocinada a la perfección, servida sobre una cama de lechuga fresca. Viene acompañada de rodajas de tomate y cebolla, gajos de limón para exprimir, y unos crujientes patacones, ofreciendo una experiencia culinaria marina fresca y tropical.',
    imagen: 'https://www.laspaginasamarillasencolombia.com/wp-content/uploads/2022/07/comida-de-mar-600x600.jpg',
    precio: 35000
  },
  {
    nombre: 'Tacos',
    descripcion: 'Auténticos tacos mexicanos, servidos en tortillas de maíz ligeramente doradas. Están generosamente rellenos de carne picada sazonada, coronados con cebolla blanca finamente picada, cilantro fresco y una vibrante salsa verde, ofreciendo un sabor tradicional y delicioso.',
    imagen: 'https://tse4.mm.bing.net/th/id/OIP.u8jBnKgZkXea9yCbSDUWowHaFR?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    precio: 12000
  },
  {
    nombre: 'Pizza Italiana',
    descripcion: 'Una pizza artesanal con una masa de borde crujiente, cubierta con salsa de tomate rica, queso mozzarella derretido, rodajas de tomates cherry frescos y hojas de albahaca fragante. La combinación de colores rojo, blanco y verde rinde homenaje a la bandera italiana.',
    imagen: 'https://babycocina.com/wp-content/uploads/2020/07/Pizza-Napolitana-Receta-Italiana.jpg',
    precio: 18000
  }
])
</script>

<style scoped>
.pagina-productos {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f4f4f4;
  padding-bottom: 3rem;
}


.banner img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  display: block;
}

.banner h1 {
  margin-bottom: 0.5rem;
  margin-block: auto;
  text-align: center;  
}

.banner p {
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.5;
}

.contenedor {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.productos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 992px) {
  .productos {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .productos {
    grid-template-columns: 1fr;
  }
}
</style>
