/**
 * ui.js
 * --------------------------------------------------
 * Responsável por formatação, exibição e renderização
 * da interface do usuário.
 * Define um único objeto global: UI
 */

var UI = {
  /* ==================================================
     UTILITY METHODS
     ================================================== */

  /**
   * Formata números com casas decimais e separador de milhar
   */
  formatNumber: function (number, decimals) {
    if (number === null || number === undefined || isNaN(number)) {
      return "0";
    }

    return Number(number).toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  /**
   * Formata valores monetários em Real (R$)
   */
  formatCurrency: function (value) {
    if (value === null || value === undefined || isNaN(value)) {
      return "R$ 0,00";
    }

    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  },

  /**
   * Exibe um elemento removendo a classe 'hidden'
   */
  showElement: function (elementID) {
    var el = document.getElementById(elementID);
    if (el) {
      el.classList.remove("hidden");
    }
  },

  /**
   * Oculta um elemento adicionando a classe 'hidden'
   */
  hideElement: function (elementID) {
    var el = document.getElementById(elementID);
    if (el) {
      el.classList.add("hidden");
    }
  },

  /**
   * Faz scroll suave até um elemento
   */
  scrollToElement: function (elementId) {
    var el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  },

  /* ==================================================
     RENDERING METHODS
     ================================================== */

  /**
   * Renderiza o resultado principal do cálculo
   */
  renderResults: function (data) {
    var modeMeta = CONFIG.TRANSPORT_MODES[data.mode];

    var html = `
      <div class="results_card results_card--route">
        <div class="results_card__label">Rota</div>
        <div class="results_card__value">
          ${data.origin} → ${data.destination}
        </div>
      </div>

      <div class="results_card results_card--distance">
        <div class="results_card__label">Distância</div>
        <div class="results_card__value">
          ${this.formatNumber(data.distance, 0)} km
        </div>
      </div>

      <div class="results_card results_card--emission">
        <div class="results_card__label">Emissão de CO₂</div>
        <div class="results_card__value">
          🍃 ${this.formatNumber(data.emission, 2)} kg
        </div>
      </div>

      <div class="results_card results_card--transport">
        <div class="results_card__label">Transporte</div>
        <div class="results_card__value">
          ${modeMeta.icon} ${modeMeta.label}
        </div>
      </div>
    `;

    if (data.mode !== "car" && data.saving) {
      html += `
        <div class="results_card results_card--saving">
          <div class="results_card__label">Economia</div>
          <div class="results_card__value">
            ${this.formatNumber(data.saving.savedKg, 2)} kg
            (${this.formatNumber(data.saving.percentage, 2)}%)
          </div>
        </div>
      `;
    }

    return html;
  },

  /**
   * Renderiza a comparação entre todos os meios de transporte
   */
  renderComparison: function (modesArray, selectedMode) {
    var maxEmission = Math.max.apply(
      null,
      modesArray.map(function (m) {
        return m.emission;
      })
    );

    var html = "";

    modesArray.forEach(function (item) {
      var meta = CONFIG.TRANSPORT_MODES[item.mode];
      var isSelected = item.mode === selectedMode;

      var percentOfMax =
        maxEmission > 0 ? (item.emission / maxEmission) * 100 : 0;

      var barColor = "green";
      if (percentOfMax > 100) barColor = "red";
      else if (percentOfMax > 75) barColor = "orange";
      else if (percentOfMax > 25) barColor = "yellow";

      html += `
        <div class="comparison_item ${
          isSelected ? "comparison_item--selected" : ""
        }">
          <div class="comparison_item__header">
            <span class="comparison_item__icon">${meta.icon}</span>
            <span class="comparison_item__label">${meta.label}</span>
            ${
              isSelected
                ? '<span class="comparison_item__badge">Selecionado</span>'
                : ""
            }
          </div>

          <div class="comparison_item__stats">
            <div>
              Emissão:
              <strong>${UI.formatNumber(item.emission, 2)} kg</strong>
            </div>
            <div>
              vs Carro:
              <strong>${UI.formatNumber(
                item.percentageVsCar,
                1
              )}%</strong>
            </div>
          </div>

          <div class="comparison_item__bar">
            <div
              class="comparison_item__bar-fill"
              style="
                width: ${percentOfMax}%;
                background-color: ${barColor};
              "
            ></div>
          </div>
        </div>
      `;
    });

    html += `
      <div class="comparison_tip">
        💡 Dica: escolher meios de transporte com menor emissão
        reduz significativamente seu impacto ambiental.
      </div>
    `;

    return html;
  },

  /**
   * Renderiza informações sobre créditos de carbono
   */
  renderCarbonCredits: function (creditsData) {
    var html = `
      <div class="carbon_grid">
        <div class="carbon_card">
          <div class="carbon_card__title">Créditos Necessários</div>
          <div class="carbon_card__value">
            ${this.formatNumber(creditsData.credits, 4)}
          </div>
          <div class="carbon_card__helper">
            1 crédito = 1000 kg de CO₂
          </div>
        </div>

        <div class="carbon_card">
          <div class="carbon_card__title">Preço Estimado</div>
          <div class="carbon_card__value">
            ${this.formatCurrency(creditsData.price.average)}
          </div>
          <div class="carbon_card__helper">
            Faixa: ${this.formatCurrency(
              creditsData.price.min
            )} – ${this.formatCurrency(creditsData.price.max)}
          </div>
        </div>
      </div>

      <div class="carbon_info">
        Créditos de carbono representam a compensação das emissões
        de CO₂ por meio de projetos ambientais certificados.
      </div>

      <button class="calculator__button">
        Compensar Emissões
      </button>
    `;

    return html;
  },

  /**
   * Exibe estado de carregamento em um botão
   */
  showLoading: function (buttonElement) {
    if (!buttonElement) return;

    buttonElement.dataset.originalText =
      buttonElement.innerHTML;

    buttonElement.disabled = true;
    buttonElement.innerHTML =
      '<span class="spinner"></span> Calculando...';
  },

  /**
   * Remove estado de carregamento do botão
   */
  hideLoading: function (buttonElement) {
    if (!buttonElement) return;

    buttonElement.disabled = false;
    if (buttonElement.dataset.originalText) {
      buttonElement.innerHTML =
        buttonElement.dataset.originalText;
    }
  }
};
