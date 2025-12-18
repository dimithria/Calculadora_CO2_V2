/**
 * calculator.js
 * --------------------------------------------------
 * Lógica de cálculos da aplicação.
 * Define um único objeto global: Calculator
 */

var Calculator = {
  /**
   * Calcula a emissão de CO₂ para um meio de transporte
   * Fórmula: distância (km) × fator de emissão
   */
  calculateEmission: function (distanceKm, transportMode) {
    var factor = CONFIG.EMISSION_FACTORS[transportMode];

    if (factor === undefined) return 0;

    var emission = distanceKm * factor;

    return Number(emission.toFixed(2));
  },

  /**
   * Calcula a emissão para todos os meios de transporte
   * e compara cada um com o carro (baseline)
   */
  calculateAllModes: function (distanceKm) {
    var results = [];
    var carEmission = this.calculateEmission(distanceKm, "car");

    for (var mode in CONFIG.EMISSION_FACTORS) {
      var emission = this.calculateEmission(distanceKm, mode);

      var percentageVsCar =
        carEmission > 0 ? (emission / carEmission) * 100 : 0;

      results.push({
        mode: mode,
        emission: Number(emission.toFixed(2)),
        percentageVsCar: Number(percentageVsCar.toFixed(2))
      });
    }

    // Ordena do menor para o maior impacto ambiental
    results.sort(function (a, b) {
      return a.emission - b.emission;
    });

    return results;
  },

  /**
   * Calcula economia de CO₂ em relação a um baseline
   */
  calculateSavings: function (emission, baselineEmission) {
    var savedKg = baselineEmission - emission;
    var percentage =
      baselineEmission > 0 ? (savedKg / baselineEmission) * 100 : 0;

    return {
      savedKg: Number(savedKg.toFixed(2)),
      percentage: Number(percentage.toFixed(2))
    };
  },

  /**
   * Calcula a quantidade de créditos de carbono necessários
   */
  calculateCarbonCredits: function (emissionKg) {
    var credits =
      emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

    return Number(credits.toFixed(4));
  },

  /**
   * Estima o preço dos créditos de carbono em reais
   */
  estimateCreditPrice: function (credits) {
    var min = credits * CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;
    var max = credits * CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;
    var average = (min + max) / 2;

    return {
      min: Number(min.toFixed(2)),
      max: Number(max.toFixed(2)),
      average: Number(average.toFixed(2))
    };
  }
};
