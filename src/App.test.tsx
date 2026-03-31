import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from './App';
import { ProductCatalogProvider } from './context/ProductCatalogContext';

function jsonResponse(data: unknown): Response {
  return {
    ok: true,
    status: 200,
    statusText: 'OK',
    json: async () => data,
    text: async () => '',
  } as Response;
}

function mockFetchCatalog(
  products: unknown[],
  favorites: unknown[] = []
): void {
  globalThis.fetch = vi.fn((input: RequestInfo | URL) => {
    const u = typeof input === 'string' ? input : input.toString();
    if (u.includes('/products/favorites')) {
      return Promise.resolve(jsonResponse(favorites));
    }
    if (u.includes('/products')) {
      return Promise.resolve(jsonResponse(products));
    }
    return Promise.reject(new Error(`fetch: ${u}`));
  }) as typeof fetch;
}

beforeEach(() => {
  mockFetchCatalog([]);
});

function renderApp(): ReturnType<typeof render> {
  return render(
    <ProductCatalogProvider>
      <App />
    </ProductCatalogProvider>
  );
}

test('renderiza catálogo vacío', async () => {
  renderApp();
  expect(screen.getByText('Productos')).toBeInTheDocument();
  await waitFor(() => {
    expect(screen.getByText(/No hay productos para mostrar/i)).toBeInTheDocument();
  });
});

test('lista productos devueltos por el API', async () => {
  mockFetchCatalog([
    {
      id: 'p1',
      name: 'Auriculares Pro',
      description: 'Bluetooth',
      category: 'electronics',
      price: 99.99,
      isFavorite: false,
    },
  ]);

  renderApp();

  await waitFor(() => {
    expect(screen.getByText('Auriculares Pro')).toBeInTheDocument();
  });
  expect(screen.getByText(/\$99\.99/)).toBeInTheDocument();
  const card = screen.getByRole('listitem');
  expect(card).toHaveTextContent('electronics');
});

test('navega al detalle y permite volver al listado', async () => {
  mockFetchCatalog([
    {
      id: 'p1',
      name: 'Teclado Mecánico',
      description: 'Switches rojos',
      category: 'electronics',
      price: 89.5,
      isFavorite: false,
    },
  ]);

  renderApp();

  await waitFor(() => {
    expect(screen.getByRole('button', { name: /Teclado Mecánico/i })).toBeInTheDocument();
  });

  await userEvent.click(
    screen.getByRole('button', { name: /Teclado Mecánico/i })
  );

  await waitFor(() => {
    expect(
      screen.getByRole('heading', { name: 'Teclado Mecánico' })
    ).toBeInTheDocument();
  });
  expect(screen.getByText('Switches rojos')).toBeInTheDocument();

  await userEvent.click(
    screen.getByRole('button', { name: /Volver al listado/i })
  );

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: 'Productos' })).toBeInTheDocument();
  });
});
