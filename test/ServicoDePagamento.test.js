const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', function () {
  describe('pagar', function () {
    it('deve registrar um pagamento com as propriedades codigoBarras, empresa e valor', function () {
      const servicoDePagamento = new ServicoDePagamento();
      const pagamento = servicoDePagamento.pagar('0987-7656-3475', 'Samar', 56.87);

      assert.strictEqual(pagamento.codigoBarras, '0987-7656-3475');
      assert.strictEqual(pagamento.empresa, 'Samar');
      assert.strictEqual(pagamento.valor, 56.87);
    });

    it('deve definir a categoria como "cara" quando o valor for maior que 100.00', function () {
      const servicoDePagamento = new ServicoDePagamento();
      const pagamento = servicoDePagamento.pagar('0987-7656-3475', 'Samar', 156.87);

      assert.strictEqual(pagamento.categoria, 'cara');
    });

    it('deve definir a categoria como "padrão" quando o valor for menor ou igual a 100.00', function () {
      const servicoDePagamento = new ServicoDePagamento();
      const pagamento = servicoDePagamento.pagar('0987-7656-3475', 'Samar', 56.87);

      assert.strictEqual(pagamento.categoria, 'padrão');
    });
  });

  describe('consultarUltimoPagamento', function () {
    it('deve retornar apenas o último pagamento realizado', function () {
      const servicoDePagamento = new ServicoDePagamento();
      servicoDePagamento.pagar('1111-1111-1111', 'Empresa A', 50.0);
      servicoDePagamento.pagar('2222-2222-2222', 'Empresa B', 200.0);

      const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();

      assert.deepStrictEqual(ultimoPagamento, {
        codigoBarras: '2222-2222-2222',
        empresa: 'Empresa B',
        valor: 200.0,
        categoria: 'cara',
      });
    });
  });
});
