/**
 * config.js
 * --------------------------------------------------
 * Configurações globais da aplicação.
 * Define um único objeto global: CONFIG
 */

var CONFIG = {
  /**
   * Fatores de emissão (kg de CO₂ por km)
   */
  EMISSION_FACTORS: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96
  },

  /**
   * Metadados dos meios de transporte
   * (usados para UI e exibição de resultados)
   */
  TRANSPORT_MODES: {
    bicycle: {
      label: "Bicicleta",
      icon: "🚲",
      color: "#10b981"
    },
    car: {
      label: "Carro",
      icon: "🚗",
      color: "#3b82f6"
    },
    bus: {
      label: "Ônibus",
      icon: "🚌",
      color: "#f59e0b"
    },
    truck: {
      label: "Caminhão",
      icon: "🚚",
      color: "#ef4444"
    }
  },

  /**
   * Configuração de créditos de carbono
   */
  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150
  },

  /**
   * Popula o datalist de cidades usando RoutesDB
   */
  populateDatalist: function () {
    var cities = RoutesDB.getAllCities();
    var datalist = document.getElementById("cities-list");

    if (!datalist) return;

    datalist.innerHTML = "";

    cities.forEach(function (city) {
      var option = document.createElement("option");
      option.value = city;
      datalist.appendChild(option);
    });
  },

  /**
   * Configura o preenchimento automático da distância
   * com base na origem e destino selecionados
   */
  setupDistanceAutofill: function () {
    var originInput = document.getElementById("origin");
    var destinationInput = document.getElementById("destination");
    var distanceInput = document.getElementById("distance");
    var manualCheckbox = document.getElementById("manual-distance");
    var helperText = document.querySelector(".calculator__helper");

    if (!originInput || !destinationInput || !distanceInput) return;

    /**
     * Tenta buscar a distância automaticamente
     */
    function tryAutofill() {
      if (manualCheckbox.checked) return;

      var origin = originInput.value.trim();
      var destination = destinationInput.value.trim();

      if (!origin || !destination) return;

      var distance = RoutesDB.findDistance(origin, destination);

      if (distance !== null) {
        distanceInput.value = distance;
        distanceInput.setAttribute("readonly", true);

        if (helperText) {
          helperText.textContent = "Distância encontrada automaticamente ✔";
          helperText.style.color = "green";
        }
      } else {
        distanceInput.value = "";

        if (helperText) {
          helperText.textContent =
            "Rota não encontrada. Você pode inserir a distância manualmente.";
          helperText.style.color = "#6b7280";
        }
      }
    }

    originInput.addEventListener("change", tryAutofill);
    destinationInput.addEventListener("change", tryAutofill);

    manualCheckbox.addEventListener("change", function () {
      if (manualCheckbox.checked) {
        distanceInput.removeAttribute("readonly");

        if (helperText) {
          helperText.textContent =
            "Insira a distância manualmente em quilômetros.";
          helperText.style.color = "#6b7280";
        }
      } else {
        distanceInput.setAttribute("readonly", true);
        tryAutofill();
      }
    });
  }
};
