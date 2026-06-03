  async function doConvert() {
    const amount = parseFloat(document.getElementById('amount').value);
    const currency = document.querySelector('input[name="currency"]:checked').value;
    const btn = document.getElementById('convertBtn');
    const box = document.getElementById('resultBox');

    if (!amount || amount <= 0) {
      box.innerHTML = '<span class="error-msg">⚠️ Adj meg érvényes, pozitív összeget!</span>';
      return;
    }

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Lekérés...';
    box.innerHTML = '<span class="result-placeholder">Árfolyam lekérése...</span>';

    try {
      const res = await fetch(`https://hexarate.paikama.co/api/rates/latest/HUF?target=${currency}`);
      if (!res.ok) throw new Error('API hiba (' + res.status + ')');
      const data = await res.json();

      const rate = data?.data?.mid;
      if (!rate) throw new Error('Nem sikerült lekérni az árfolyamot');

      const converted = (amount * rate).toFixed(2);
      const rateDisplay = (1 / rate).toFixed(2);

      box.innerHTML = `
        <div class="result-main">
          ${Number(amount).toLocaleString('hu-HU')} HUF = <strong>${converted} ${currency}</strong>
        </div>
        <div class="result-rate">
          1 ${currency} ≈ ${rateDisplay} HUF &nbsp;·&nbsp; Forrás: hexarate.paikama.co
        </div>
      `;
    } catch (err) {
      box.innerHTML = `<span class="error-msg">⚠️ ${err.message}</span>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = '⇄ Átváltás';
    }
  }

  document.getElementById('amount').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') doConvert();
  });