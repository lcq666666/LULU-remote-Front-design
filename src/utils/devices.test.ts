import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_DEVICES,
  createDeviceRecord,
  getQualityPresetById,
  isValidIpv4,
  jitterOnlineLatencies,
  removeDeviceById,
  setDeviceConnectedState,
  toggleDeviceOnlineState,
  validateDeviceInput,
} from './devices';

test('validates IPv4 addresses accurately', () => {
  assert.equal(isValidIpv4('100.64.12.8'), true);
  assert.equal(isValidIpv4('192.168.1.1'), true);
  assert.equal(isValidIpv4('255.255.255.0'), true);
  assert.equal(isValidIpv4('999.1.1.1'), false);
  assert.equal(isValidIpv4('100.64.12'), false);
  assert.equal(isValidIpv4('not-an-ip'), false);
});

test('validateDeviceInput catches empty fields, bad IP, and duplicates', () => {
  const emptyRes = validateDeviceInput('', '', INITIAL_DEVICES);
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.nameError);
  assert.ok(emptyRes.ipError);

  const dupRes = validateDeviceInput('重复主机', '100.64.12.8', INITIAL_DEVICES);
  assert.equal(dupRes.valid, false);
  assert.equal(dupRes.nameError, undefined);
  assert.ok(dupRes.ipError);

  const okRes = validateDeviceInput('实验室主机', '100.64.30.9', INITIAL_DEVICES);
  assert.equal(okRes.valid, true);
  assert.equal(okRes.nameError, undefined);
  assert.equal(okRes.ipError, undefined);
});

test('toggles online/offline state and clears connected flag when offline', () => {
  const connectedList = setDeviceConnectedState(INITIAL_DEVICES, 'dev-study-pc', true);
  assert.equal(connectedList[0].connected, true);

  const offlineList = toggleDeviceOnlineState(connectedList, 'dev-study-pc');
  assert.equal(offlineList[0].status, 'offline');
  assert.equal(offlineList[0].latencyMs, null);
  assert.equal(offlineList[0].connected, false);

  const backOnline = toggleDeviceOnlineState(offlineList, 'dev-study-pc');
  assert.equal(backOnline[0].status, 'online');
  assert.equal(typeof backOnline[0].latencyMs, 'number');
});

test('cannot mark offline device as connected', () => {
  const result = setDeviceConnectedState(INITIAL_DEVICES, 'dev-living-host', true);
  const living = result.find((d) => d.id === 'dev-living-host');
  assert.equal(living?.connected, false);
});

test('creates and removes devices cleanly', () => {
  const created = createDeviceRecord('设计渲染机', '100.64.40.2', 9);
  const withNew = [...INITIAL_DEVICES, created];
  assert.equal(withNew.length, 4);
  assert.equal(created.status, 'online');
  assert.equal(created.latencyMs, 9);

  const removed = removeDeviceById(withNew, created.id);
  assert.equal(removed.length, 3);
});

test('jitterOnlineLatencies updates only online devices within bounds', () => {
  const updated = jitterOnlineLatencies(INITIAL_DEVICES, [3, -2, 5]);
  assert.equal(updated[0].latencyMs, 15);
  assert.equal(updated[1].latencyMs, 16);
  assert.equal(updated[2].latencyMs, null);
});

test('getQualityPresetById returns matching preset details', () => {
  assert.equal(getQualityPresetById('office-1080p').label, '办公 1080p');
  assert.equal(getQualityPresetById('hd').resolution, '2560×1440');
});
