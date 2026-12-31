const test = require('node:test');
const assert = require('node:assert');
const { calculateFee } = require('../src/fee');

test('motorbike 07:30 -> 11:30 (4 giờ đầu)', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '11:30'), 3000);
});

test('motorbike 07:30 -> 12:10 (4 giờ 40 phút, làm tròn 5 giờ)', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '12:10'), 4000);
});

test('motorbike 18:00 -> 22:00 (4 giờ, ra đúng 22:00 tính phụ thu đêm)', () => {
  assert.strictEqual(calculateFee('motorbike', '18:00', '22:00'), 8000);
});

test('motorbike 06:00 -> 23:00 (chạm trần tối đa 15.000 đ)', () => {
  assert.strictEqual(calculateFee('motorbike', '06:00', '23:00'), 15000);
});

test('bicycle 07:00 -> 13:00 (6 giờ)', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '13:00'), 3000);
});

test('bicycle 21:00 -> 23:30 (2 giờ 30 phút, lấy xe lúc 23:30)', () => {
  assert.strictEqual(calculateFee('bicycle', '21:00', '23:30'), 5000);
});

test('chỗ lạ: motorbike gửi qua đêm 20:00 -> 07:00 (giờ ra sớm hơn giờ vào)', () => {
  assert.strictEqual(calculateFee('motorbike', '20:00', '07:00'), 3000);
});
