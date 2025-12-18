/**
 * routes-data.js
 * --------------------------------------------------
 * Base de dados simples de rotas brasileiras.
 * Define um único objeto global: RoutesDB
 * 
 * Estrutura:
 * RoutesDB = {
 *   routes: [ { origin, destination, distanceKm }, ... ],
 *   getAllCities: function() {},
 *   findDistance: function(origin, destination) {}
 * }
 */

var RoutesDB = {
  /**
   * Lista de rotas populares no Brasil
   * Distâncias aproximadas em quilômetros
   */
  routes: [
    /* Sudeste */
    { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
    { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKm: 586 },
    { origin: "Rio de Janeiro, RJ", destination: "Belo Horizonte, MG", distanceKm: 434 },
    { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
    { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKm: 13 },
    { origin: "Belo Horizonte, MG", destination: "Ouro Preto, MG", distanceKm: 100 },
    { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 72 },
    { origin: "São Paulo, SP", destination: "Ribeirão Preto, SP", distanceKm: 315 },

    /* Centro-Oeste */
    { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
    { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKm: 1148 },
    { origin: "Belo Horizonte, MG", destination: "Brasília, DF", distanceKm: 740 },
    { origin: "Goiânia, GO", destination: "Brasília, DF", distanceKm: 209 },
    { origin: "Cuiabá, MT", destination: "Brasília, DF", distanceKm: 1133 },
    { origin: "Campo Grande, MS", destination: "Brasília, DF", distanceKm: 1134 },

    /* Sul */
    { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
    { origin: "Curitiba, PR", destination: "Florianópolis, SC", distanceKm: 300 },
    { origin: "Florianópolis, SC", destination: "Porto Alegre, RS", distanceKm: 476 },
    { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKm: 711 },
    { origin: "Londrina, PR", destination: "Maringá, PR", distanceKm: 114 },

    /* Nordeste */
    { origin: "Brasília, DF", destination: "Salvador, BA", distanceKm: 1446 },
    { origin: "Salvador, BA", destination: "Recife, PE", distanceKm: 839 },
    { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKm: 800 },
    { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 537 },
    { origin: "Salvador, BA", destination: "Aracaju, SE", distanceKm: 356 },
    { origin: "João Pessoa, PB", destination: "Recife, PE", distanceKm: 120 },
    { origin: "Maceió, AL", destination: "Recife, PE", distanceKm: 285 },

    /* Norte */
    { origin: "Brasília, DF", destination: "Palmas, TO", distanceKm: 973 },
    { origin: "Palmas, TO", destination: "Belém, PA", distanceKm: 1283 },
    { origin: "Belém, PA", destination: "Manaus, AM", distanceKm: 1293 },
    { origin: "Manaus, AM", destination: "Boa Vista, RR", distanceKm: 785 },
    { origin: "Rio Branco, AC", destination: "Porto Velho, RO", distanceKm: 544 },
    { origin: "Porto Velho, RO", destination: "Manaus, AM", distanceKm: 901 },

    /* Conexões adicionais */
    { origin: "São Luís, MA", destination: "Teresina, PI", distanceKm: 446 },
    { origin: "Teresina, PI", destination: "Fortaleza, CE", distanceKm: 634 }
  ],

  /**
   * Retorna todas as cidades únicas presentes nas rotas
   * - Extrai origin e destination
   * - Remove duplicatas
   * - Ordena alfabeticamente
   */
  getAllCities: function () {
    var cities = [];

    this.routes.forEach(function (route) {
      cities.push(route.origin);
      cities.push(route.destination);
    });

    // Remove duplicatas
    var uniqueCities = Array.from(new Set(cities));

    // Ordena alfabeticamente
    uniqueCities.sort(function (a, b) {
      return a.localeCompare(b, "pt-BR");
    });

    return uniqueCities;
  },

  /**
   * Busca a distância entre duas cidades
   * - Aceita busca em ambas as direções (origem-destino ou destino-origem)
   * - Normaliza entrada (trim + lowercase)
   * - Retorna distância em km ou null se não encontrada
   */
  findDistance: function (origin, destination) {
    if (!origin || !destination) {
      return null;
    }

    var o = origin.trim().toLowerCase();
    var d = destination.trim().toLowerCase();

    for (var i = 0; i < this.routes.length; i++) {
      var route = this.routes[i];

      var routeOrigin = route.origin.toLowerCase();
      var routeDestination = route.destination.toLowerCase();

      if (
        (routeOrigin === o && routeDestination === d) ||
        (routeOrigin === d && routeDestination === o)
      ) {
        return route.distanceKm;
      }
    }

    return null;
  }
};
