import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PORT,
  INITIAL_DEVICES,
  createDeviceRecord,
  generatePairingPin,
  getQualityPresetById,
  isValidIpv4,
  isValidPort,
  jitterOnlineLatencies,
  markDevicePaired,
  removeDeviceById,
  setDeviceConnectedState,
  toggleDeviceOnlineState,
  updateDeviceRecord,
  validateDeviceInput,
} from './devices';

test('validates IPv4 addresses and port numbers accurately', () => {
  assert.equal(isValidIpv4('100.64.12.8'), true);
  assert.equal(isValidIpv4('192.168.1.108'), true);
  assert.equal(isValidIpv4('999.1.1.1'), false);
  assert.equal(isValidPort(47989), true);
  assert.equal(isValidPort('1'), true);
  assert.equal(isValidPort('65535'), true);
  assert.equal(isValidPort('0'), false);
  assert.equal(isValidPort('70000'), false);
  assert.equal(isValidPort('abc'), false);
});

test('validateDeviceInput checks name, IP, port, and supports edit self-IP', () => {
  const emptyRes = validateDeviceInput('', '', INITIAL_DEVICES, '');
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.nameError);
  assert.ok(emptyRes.ipError);
  assert.ok(emptyRes.portError);

  const dupRes = validateDeviceInput('重复主机', '100.64.12.8', INITIAL_DEVICES, 47989);
  assert.equal(dupRes.valid, false);
  assert.ok(dupRes.ipError);

  const editSelfRes = validateDeviceInput(
    '书房主控机',
    '100.64.12.8',
    INITIAL_DEVICES,
    47990,
    'dev-study-pc'
  );
  assert.equal(editSelfRes.valid, true);
  assert.equal(editSelfRes.ipError, undefined);
});

test('creates unpaired device by default and transitions to paired cleanly', () => {
  const created = createDeviceRecord('设计渲染机', '100.64.40.2', DEFAULT_PORT, 9);
  assert.equal(created.paired, false);
  assert.equal(created.port, 47989);

  const list = [...INITIAL_DEVICES, created];
  const pairedList = markDevicePaired(list, created.id);
  const updated = pairedList.find((d) => d.id === created.id);
  assert.equal(updated?.paired, true);
});

test('updates device details and removes cleanly', () => {
  const edited = updateDeviceRecord(INITIAL_DEVICES, 'dev-study-pc', {
    name: '书房主力机',
    ip: '100.64.12.9',
    port: 47990,
  });
  assert.equal(edited[0].name, '书房主力机');
  assert.equal(edited[0].ip, '100.64.12.9');
  assert.equal(edited[0].port, 47990);

  const removed = removeDeviceById(edited, 'dev-study-pc');
  assert.equal(removed.length, 2);
});

test('generates 4-digit pairing PIN codes', () => {
  assert.equal(generatePairingPin(4829), '4829');
  assert.equal(generatePairingPin(42), '0042');
  const randomPin = generatePairingPin();
  assert.match(randomPin, /^\d{4}$/);
});

test('toggles online/offline state, connection state, and latency jitter', () => {
  const connected = setDeviceConnectedState(INITIAL_DEVICES, 'dev-study-pc', true);
  assert.equal(connected[0].connected, true);

  const offline = toggleDeviceOnlineState(connected, 'dev-study-pc');
  assert.equal(offline[0].status, 'offline');
  assert.equal(offline[0].connected, false);

  const jittered = jitterOnlineLatencies(INITIAL_DEVICES, [3, -2, 5]);
  assert.equal(jittered[0].latencyMs, 15);
  assert.equal(jittered[1].latencyMs, 16);
  assert.equal(jittered[2].latencyMs, null);
  assert.equal(getQualityPresetById('office-1080p').label, '办公 1080p');
});
