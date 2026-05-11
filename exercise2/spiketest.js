import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '10s', target: 20 },
    { duration: '30s', target: 20 },
    { duration: '10s', target: 5 },
    { duration: '1m', target: 5 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
    http_reqs: ['rate>6'],
  },
  summaryTrendStats: ['min', 'avg', 'med', 'p(50)', 'p(95)', 'p(99)', 'max'],
};

export function setup() {
  const res = http.post(
    'https://quickpizza.grafana.com/api/users/token/login',
    JSON.stringify({
      username: 'default',
      password: '12345678',
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  check(res, {
    'login worked': (r) => r.status === 200,
  });

  return res.json('token');
}

export default function (token) {
  const res = http.post(
    'https://quickpizza.grafana.com/api/pizza',
    JSON.stringify({
      maxCaloriesPerSlice: 500,
      mustBeVegetarian: false,
      excludedIngredients: ['pepperoni'],
      excludedTools: ['knife'],
      maxNumberOfToppings: 6,
      minNumberOfToppings: 2,
      customName: '',
    }),
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  );

  check(res, {
    'pizza request worked': (r) => r.status === 200,
    'got pizza name': (r) => Boolean(r.json('pizza.name')),
  });

  sleep(1);
}
