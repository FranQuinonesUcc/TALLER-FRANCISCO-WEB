let currentStep = 0;
const steps = document.querySelectorAll(".step");

function nextStep() {
  if (currentStep < steps.length - 1) {
    steps[currentStep].classList.remove("active");
    currentStep++;
    steps[currentStep].classList.add("active");
  }
}

const data = {
  Europa: [
    { 
      name: "España", 
      flag: "https://flagcdn.com/w320/es.png",
      cities: [
        { name: "Madrid",  price: 1150 },
        { name: "Barcelona", price: 1080 }
      ]
    },
    { 
      name: "Francia", 
      flag: "https://flagcdn.com/w320/fr.png",
      cities: [
        { name: "París",  price: 1250 },
        { name: "Lyon",  price: 990 }
      ]
    }
  ],

  América: [
    { 
      name: "Brasil", 
      flag: "https://flagcdn.com/w320/br.png",
      cities: [
        { name: "Río de Janeiro", price: 1100 },
        { name: "São Paulo", price: 950 }
      ]
    },
    { 
      name: "Estados Unidos", 
      flag: "https://flagcdn.com/w320/us.png",
      cities: [
        { name: "Nueva York",  price: 1300 },
        { name: "Los Ángeles", price: 1200 }
      ]
    }
  ],

  Asia: [
    { 
      name: "Japón", 
      flag: "https://flagcdn.com/w320/jp.png",
      cities: [
        { name: "Tokio",  price: 1400 },
        { name: "Osaka",  price: 1280 }
      ]
    },
    { 
      name: "China", 
      flag: "https://flagcdn.com/w320/cn.png",
      cities: [
        { name: "Pekín", price: 1320 },
        { name: "Shanghái", price: 1250 }
      ]
    }
  ],

  África: [
    { 
      name: "Sudáfrica", 
      flag: "https://flagcdn.com/w320/za.png",
      cities: [
        { name: "Ciudad del Cabo",  price: 1150 },
        { name: "Johannesburgo", price: 1050 }
      ]
    },
    { 
      name: "Egipto", 
      flag: "https://flagcdn.com/w320/eg.png",
      cities: [
        { name: "El Cairo",  price: 990 },
        { name: "Alejandría", price: 950 }
      ]
    }
  ],

  Oceanía: [
    { 
      name: "Australia", 
      flag: "https://flagcdn.com/w320/au.png",
      cities: [
        { name: "Sídney", price: 1600 },
        { name: "Melbourne",  price: 1500 }
      ]
    },
    { 
      name: "Nueva Zelanda", 
      flag: "https://flagcdn.com/w320/nz.png",
      cities: [
        { name: "Auckland",  price: 1550 },
        { name: "Wellington",  price: 1480 }
      ]
    }
  ]
};



function showCountries(continent) {
  const container = document.getElementById("countries");
  const title = document.getElementById("title-countries");

  container.innerHTML = "";
  title.innerText = `Países en ${continent}`;

  data[continent].forEach(country => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.onclick = () => showCities(continent, country.name);
    div.innerHTML = `
      <img src="${country.flag}" alt="${country.name}">
      <p>${country.name}</p>
    `;
    container.appendChild(div);
  });

  nextStep(); 
}


function showCities(continent, countryName) {
  const container = document.getElementById("cities");
  const title = document.getElementById("title-cities");

  container.innerHTML = "";
  title.innerText = `Ciudades en ${countryName}`;

  const country = data[continent].find(c => c.name === countryName);

  country.cities.forEach(city => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img src="${city.img}" alt="${city.name}">
      <div class="city-info">
        <h3>${city.name}</h3>
        <p class="price">Vuelo desde $${city.price}</p>
        <button onclick="chooseFlight('${city.name}')">Elegir vuelo</button>
      </div>
    `;
    container.appendChild(div);
  });

  nextStep(); 
}


function chooseFlight(city) {
  alert(`✅ Has elegido un vuelo a ${city}`);
  nextStep(); 
}
