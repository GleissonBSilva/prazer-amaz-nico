/**
 * Pix Payload Generator (BR Code / EMV QRCPS)
 * Standardized by Banco Central do Brasil
 */

export function generatePixPayload(
  key: string,
  amount: number,
  merchantName: string,
  merchantCity: string,
  txId: string = '***'
): string {
  const formatField = (id: string, value: string) => {
    const len = value.length.toString().padStart(2, '0');
    return `${id}${len}${value}`;
  };

  const merchantInfo = 
    formatField('00', 'br.gov.bcb.pix') + 
    formatField('01', key);

  let payload = 
    formatField('00', '01') + // Payload Format Indicator
    formatField('26', merchantInfo) + // Merchant Account Info
    formatField('52', '0000') + // Merchant Category Code
    formatField('53', '986') + // Transaction Currency (BRL)
    formatField('54', amount.toFixed(2)) + // Transaction Amount
    formatField('58', 'BR') + // Country Code
    formatField('59', merchantName.substring(0, 25)) + // Merchant Name
    formatField('60', merchantCity.substring(0, 15)) + // Merchant City
    formatField('62', formatField('05', txId)); // Additional Data (TxID)

  payload += '6304'; // CRC16 Identifier

  // CRC16 Calculation (CCITT-FALSE)
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc <<= 1;
      }
    }
  }
  
  const finalCrc = (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  return payload + finalCrc;
}
