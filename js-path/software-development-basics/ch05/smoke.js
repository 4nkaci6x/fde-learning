const base = 'http://localhost:3000';

try {
  const response = await fetch(`${base}/api/menu`);
  const menu = await response.json();

  if (response.status === 200 && menu.length > 0) {
    console.log('PASS: menu');
  } else {
    console.log('FAIL: menu');
    process.exitCode = 1;
  }
} catch (error) {
  console.log('FAIL: could not reach the server');
  process.exitCode = 1;
}
