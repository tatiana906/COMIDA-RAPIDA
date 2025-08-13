<template>
  <div class="pagina-productos">
    <div class="banner">
      <h1>Perros y Salchipapas</h1>
      <img src="https://video-images.vice.com/articles/5b917f4475a75c0008595b96/lede/1536262766738-10.jpeg?image-resize-opts=Y3JvcD0xeHc6MC44NDIzeGg7MHh3LDAuMTEyNHhoJnJlc2l6ZT0xMjAwOiomcmVzaXplPTEyMDA6Kg" alt="">
    </div>

    <div class="contenedor">
      <div class="productos">
        <Card
          v-for="(salchi, index) in salchipapas"
          :key="'salchi-' + index"
          :producto="salchi"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import Card from '../components/Card.vue'
      const salchipapas= ref([
        {
          nombre: 'Salchipapa Clásica',
          descripcion: 'Un festín de crujientes papas fritas y trozos de salchicha perfectamente dorados, generosamente bañados con el trío clásico de ketchup, mostaza y mayonesa',
          imagen: 'https://tse3.mm.bing.net/th/id/OIP.cVy2kUbTT_vVxzMQDzrbAgHaEE?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
          precio: 10000
        },
        {
          nombre: 'Salchipapa Mixta',
          descripcion: 'Una generosa porción de papas fritas crujientes y salchichas en rodajas, coronada con un huevo frito con la yema líquida. Acompañada de una fresca ensalada de lechuga y tomate, y bañada con mayonesa y ketchup, ofreciendo una combinación de sabores y texturas.',
          imagen: 'https://video-images.vice.com/articles/5b917f4475a75c0008595b96/lede/1536262766738-10.jpeg?image-resize-opts=Y3JvcD0xeHc6MC44NDIzeGg7MHh3LDAuMTEyNHhoJnJlc2l6ZT0xMjAwOiomcmVzaXplPTEyMDA6Kg',
          precio: 12000
        },
        {
          nombre: 'Salchipapa Especial',
          descripcion: 'Una abundante porción de papas fritas coronada con una generosa capa de salsa de queso cremosa y derretida, espolvoreada con granos de maíz dulce y crujientes trozos de tocineta frita. Una opción decadente y llena de sabor, ideal para los amantes del queso.',
          imagen: 'https://images.rappi.com/restaurants_background/danny-home-1605878502109_hq.jpeg?e=webp&d=700x100&q=10',
          precio: 14000
        },
        {
          nombre: 'Perro Sencillo',
          descripcion: 'Un hot dog cargado con una salchicha jugosa, cubierto con cebolla crocante frita, una salsa cremosa de queso, y una generosa porción de tocineta crujiente picada. Finalizado con un toque de salsa roja, posiblemente BBQ o ketchup, y un hilo de mayonesa o aderezo blanco.',
          imagen: 'https://media-cdn.tripadvisor.com/media/photo-s/22/09/4a/6b/texasdog-cebolla-crujiente.jpg',
          precio: 9000
        },
        {
          nombre: 'Perro Especial',
          descripcion: 'Un hot dog clásico, generosamente cargado en un pan suave y tostado. Está relleno con una salchicha, cubierto con una mezcla de cebolla picada o de papa, queso rallado, y una abundante combinación de salsas: ketchup, mayonesa y una salsa verde tipo mostaneza o tártara. Ideal para un gusto lleno de sabor y texturas, acompañado por una gaseosa.',
          imagen: 'https://www.portaldoholanda.com.br/sites/default/files/portaldoholandad-whatsappimage2023-09-09at141455-1257018.jpeg',
          precio: 11000
        },
        {
          nombre: 'Perro Mexicano',
          descripcion: 'Un hot dog con una salchicha gruesa, servido en un pan ligeramente tostado. Viene cargado con una base de lo que parece ser repollo picado o algún encurtido, rodajas de tomate, y generosas cantidades de ketchup y mostaza. Se corona con jalapeños encurtidos para un toque picante y una rodaja de zanahoria, ofreciendo una combinación audaz de sabores.',
          imagen: 'https://th.bing.com/th/id/R.a60c3551249b92015890d4d9105d56a7?rik=mGzlmVy%2bQnUSdQ&riu=http%3a%2f%2f1.bp.blogspot.com%2f-Sc3Y_AbvT80%2fT0nFO-SnSzI%2fAAAAAAAAAPQ%2fCJQfaOtD-Ns%2fs1600%2fplatillos%2bmexicanos%2b054.jpg&ehk=5IH%2fU7ySdC919baS8hemyb5G8Q%2bE6vrfDnrsCvOAnu0%3d&risl=&pid=ImgRaw&r=0',
          precio: 11500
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
