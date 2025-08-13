<template>
  <div class="pagina-hamburguesas">
    <div class="banner">
      <h1>Hamburguesas</h1>
      <img src="https://i.pinimg.com/736x/78/c2/59/78c259e0e0325726a10f11671331860e.jpg" alt="">
    </div>

    <div class="contenedor">
      <div class="productos">
        <Card
          v-for="(hamburguesa, index) in hamburguesas"
          :key="index"
          :producto="hamburguesa"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import Card from '../components/Card.vue'

const hamburguesas= ref ([
        {
          nombre: 'Hamburguesa Clásica',
          descripcion: 'Deliciosa hamburguesa con carne 100% de res a la parrilla, acompañada de lechuga fresca, cebolla morada crocante y tomate jugoso, todo dentro de un suave pan con ajonjolí. Sabor tradicional con el toque perfecto.',
          imagen: 'https://tse1.mm.bing.net/th/id/OIP.mGa2QCwGIuABXecmwHii-AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
          precio: 12000
        },
        {
          nombre: 'Hamburguesa Mixta',
          descripcion: 'Jugosa combinación de carne y pollo desmechado, acompañada de crujiente tocineta, queso fundido, lechuga fresca, rodajas de tomate y salsas especiales en un pan artesanal tipo brioche. Una explosión de sabor en cada bocado.',
          imagen: 'https://i2.wp.com/chivoloco.com/wp-content/uploads/2020/09/mix.png?fit=1080%2C1080&ssl=1',
          precio: 15000
        },
        {
          nombre: 'Hamburguesa Especial',
          descripcion: 'Una creación imponente con carne de res, queso cheddar, tocineta crujiente, un huevo, abundante lechuga picada, tomate fresco y una mezcla de salsas cremosas y picantes, todo entre un suave pan tostado. Acompañada de papas fritas doradas',
          imagen: 'https://www.saborvenezolanokendall.com/cdn/shop/products/HAMBURGUESAESPECIAL3-min_800x.jpg?v=1612293532',
          precio: 18000
        },
        {
          nombre: 'Hamburguesa Vegetariana',
          descripcion: 'Hecha con una deliciosa hamburguesa de garbanzos y vegetales, acompañada de crujientes rodajas de pepino, finas láminas de cebolla blanca y cremosas rebanadas de aguacate. Todo esto se sirve entre un pan artesanal oscuro y rústico, con un toque de hierbas frescas y atada con cuerda para una presentación encantadora.',
          imagen: 'https://www.pequerecetas.com/wp-content/uploads/2009/04/hamburguesa-de-garbanzos-casera-receta.jpg',
          precio: 14000
        },
        {
          nombre: 'Hamburguesa BBQ',
          descripcion: 'Una jugosa hamburguesa de carne cubierta con dos capas de queso cheddar derretido y hojas frescas de lechuga. Coronada con cebolla caramelizada y bañada generosamente en una rica salsa BBQ ahumada que se desborda por los lados. Servida en un pan brioche suave, acompañada de papas fritas.',
          imagen: 'https://images.mrcook.app/recipe-image/01931c75-5b79-72dc-8193-b310b1e7c9c2',
          precio: 16000
        },
        {
          nombre: 'Hamburguesa Picante',
          descripcion: 'Una explosión de sabor picante con una jugosa carne de res, cubierta con queso suizo derretido y una capa de ensalada de col picante (coleslaw). Se corona con tiernas lonchas de roast beef y una generosa cantidad de salsa picante o Sriracha que le da un toque vibrante. Todo esto se sirve en un pan de hamburguesa con semillas de sésamo negro. Acompañada de crujientes papas fritas en una canasta metálica.',
          imagen: 'https://tse3.mm.bing.net/th/id/OIP.9Zl2olvXAdHw7ouYvkJGDwHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
          precio: 17000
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



  