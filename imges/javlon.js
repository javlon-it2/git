  const { createApp, ref } = Vue

  createApp({
    data() {
      return {
        message:"salom dunyo js",
        raqam: 1,
        input: "hech narsa ",
        bosildi: null,
      }
    },
    methods:{
      val(){
            let o = document.querySelector("h1")
            o.innerHTML= this.input
            this.bosildi = true
        },
        apiga(){
            const pkey=" pk_test_51RMWkeRPMZ4GBA7G3iFcez1FykxOuV4Oi5iHuZI9RsCrGueLV36PzKg8VI8uR5c9MbHtBEV6dFOmHeTBHKvBtsaI007BzldAHI"
          
          }
    }
  }).mount('#app')
