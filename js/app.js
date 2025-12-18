/**
 * app.js
 * --------------------------------------------------
 * Arquivo principal da aplicação.
 * Responsável por inicialização e tratamento de eventos.
 * Não define novos globais além do escopo local.
 */

(function () {
  /**
   * Aguarda o DOM estar completamente carregado
   */
  document.addEventListener("DOMContentLoaded", function () {
    /* ==================================================
       INITIALIZATION
       ================================================== */

    // 1. Preenche o datalist de cidades
    CONFIG.populateDatalist();

    // 2. Ativa o preenchimento automático da distância
    CONFIG.setupDistanceAutofill();

    // 3. Obtém o formulário da calculadora
    var formElement = document.getElementById("calculator-form");

    if (!formElement) {
      console.error("Formulário não encontrado!");
      return;
    }

    // 4. Adiciona listener de submit ao formulário
    formElement.addEventListener("submit", handleFormSubmit);

    // 5. Log de inicialização
    console.log("Calculadora inicializada!");
  });

  /**
   * ==================================================
   * FORM SUBMIT HANDLER
   * ==================================================
   */
  function handleFormSubmit(event) {
    // 1. Evita o comportamento padrão do formulário
    event.preventDefault();

    /* ----------------------------------------------
       2. Coleta e normaliza os valores do formulário
       ---------------------------------------------- */
    var originValue = document
      .getElementById("origin")
      .value.trim();

    var destinationValue = document
      .getElementById("destination")
      .value.trim();

    var distanceValue = parseFloat(
      document.getElementById("distance").value
    );

    var transportRadio = document.querySelector(
      'input[name="transport"]:checked'
    );

    var transportMode = transportRadio
      ? transportRadio.value
      : null;

    /* ----------------------------------------------
       3. Validação dos dados
       ---------------------------------------------- */
    if (
      !originValue ||
      !destinationValue ||
      !distanceValue ||
      !transportMode
    ) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    if (isNaN(distanceValue) || distanceValue <= 0) {
      alert("A distância deve ser um número maior que zero.");
      return;
    }

    /* ----------------------------------------------
       4. Botão de submit
       ---------------------------------------------- */
    var submitButton = event.submitter;

    // 5. Mostra estado de carregamento
    UI.showLoading(submitButton);

    /* ----------------------------------------------
       6. Oculta resultados anteriores
       ---------------------------------------------- */
    UI.hideElement("results");
    UI.hideElement("comparison");
    UI.hideElement("carbon-credits");

    /* ----------------------------------------------
       7. Simula processamento (delay)
       ---------------------------------------------- */
    setTimeout(function () {
      try {
        /* ------------------------------------------
           CÁLCULOS
           ------------------------------------------ */

        // Emissão para o modo selecionado
        var emissionSelected =
          Calculator.calculateEmission(
            distanceValue,
            transportMode
          );

        // Emissão do carro como baseline
        var carEmission =
          Calculator.calculateEmission(
            distanceValue,
            "car"
          );

        // Economia de CO₂ em relação ao carro
        var savingData =
          transportMode !== "car"
            ? Calculator.calculateSavings(
                emissionSelected,
                carEmission
              )
            : null;

        // Comparação entre todos os modos
        var comparisonData =
          Calculator.calculateAllModes(distanceValue);

        // Créditos de carbono
        var credits =
          Calculator.calculateCarbonCredits(
            emissionSelected
          );

        var creditPrice =
          Calculator.estimateCreditPrice(credits);

        /* ------------------------------------------
           PREPARAÇÃO DOS DADOS PARA UI
           ------------------------------------------ */
        var resultsData = {
          origin: originValue,
          destination: destinationValue,
          distance: distanceValue,
          emission: emissionSelected,
          mode: transportMode,
          saving: savingData
        };

        var creditsData = {
          credits: credits,
          price: creditPrice
        };

        /* ------------------------------------------
           RENDERIZAÇÃO
           ------------------------------------------ */

        // Resultados principais
        document.getElementById(
          "results-content"
        ).innerHTML = UI.renderResults(resultsData);

        // Comparação
        document.getElementById(
          "comparison-content"
        ).innerHTML = UI.renderComparison(
          comparisonData,
          transportMode
        );

        // Créditos de carbono
        document.getElementById(
          "carbon-credits-content"
        ).innerHTML =
          UI.renderCarbonCredits(creditsData);

        /* ------------------------------------------
           EXIBIÇÃO E SCROLL
           ------------------------------------------ */
        UI.showElement("results");
        UI.showElement("comparison");
        UI.showElement("carbon-credits");

        UI.scrollToElement("results");

        // Remove loading
        UI.hideLoading(submitButton);
      } catch (error) {
        /* ------------------------------------------
           TRATAMENTO DE ERROS
           ------------------------------------------ */
        console.error(
          "Erro ao processar cálculo:",
          error
        );

        alert(
          "Ocorreu um erro ao calcular a emissão. Tente novamente."
        );

        UI.hideLoading(submitButton);
      }
    }, 1500);
  }
})();
