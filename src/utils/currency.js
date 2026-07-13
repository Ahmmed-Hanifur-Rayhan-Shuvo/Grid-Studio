// USD to BDT Conversion Rate (1 USD = 120 BDT)
export const USD_TO_BDT = 120;

export const convertToBDT = (usdPrice) => {
  // Check if usdPrice is a number, if not convert it
  const price = typeof usdPrice === 'string' ? parseFloat(usdPrice) : usdPrice;
  return isNaN(price) ? 0 : price * USD_TO_BDT;
};

export const formatBDT = (amount) => {
  // Check if amount is a number, if not convert it
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return isNaN(num) ? '৳0.00' : `৳${num.toFixed(2)}`;
};

export const formatUSD = (amount) => {
  // Check if amount is a number, if not convert it
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return isNaN(num) ? '$0.00' : `$${num.toFixed(2)}`;
};

export const getPriceDisplay = (usdPrice, showBDT = true) => {
  // Check if usdPrice is a number, if not convert it
  const price = typeof usdPrice === 'string' ? parseFloat(usdPrice) : usdPrice;
  const validPrice = isNaN(price) ? 0 : price;
  
  if (showBDT) {
    const bdt = convertToBDT(validPrice);
    return {
      usd: formatUSD(validPrice),
      bdt: formatBDT(bdt)
    };
  }
  return {
    usd: formatUSD(validPrice)
  };
};