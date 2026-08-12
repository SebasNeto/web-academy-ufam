import { FavoritesContext } from "@/app/State/FavoritesProvider";
import { mockProducts } from "@/app/mocks/products";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import FavoritesList from "./FavoritesList";

interface FavoritesHarnessProps {
  initialFavorites: typeof mockProducts;
}

function FavoritesHarness({ initialFavorites }: FavoritesHarnessProps) {
  const [favorites, setFavorites] = useState(initialFavorites);

  return (
    <FavoritesContext.Provider value={{ favorites, setFavorites }}>
      <FavoritesList />
    </FavoritesContext.Provider>
  );
}

function renderFavorites(initialFavorites: typeof mockProducts = []) {
  return render(<FavoritesHarness initialFavorites={initialFavorites} />);
}

describe("FavoritesList", () => {
  it("exibe o estado vazio e o resumo zerado quando não há favoritos", () => {
    renderFavorites();

    expect(
      screen.getByRole("heading", { name: "Lista de favoritos:" }),
    ).toHaveClass("card-title", "mb-4", "fw-bold");
    expect(
      screen.getByText("Sua lista de favoritos está vazia."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getByText("Quantidade de produtos: 0")).toBeInTheDocument();
    expect(screen.getByText("Valor total: R$ 0")).toBeInTheDocument();
  });

  it("exibe a tabela, os produtos e os totais calculados", () => {
    const favorites = mockProducts.slice(0, 2);

    renderFavorites(favorites);

    expect(screen.getByRole("table")).toHaveClass("table", "table-borderless");
    expect(screen.getByRole("columnheader", { name: "Produto" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Preço" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Desconto" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Opções" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: /Notebook/ })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: /Smartphone/ })).toBeInTheDocument();
    expect(screen.getByText("R$ 1955.00")).toBeInTheDocument();
    expect(screen.getByText("R$ 2207.08")).toBeInTheDocument();
    expect(screen.getByText("Quantidade de produtos: 2")).toBeInTheDocument();
    expect(screen.getByText("Valor total: R$ 4162.08")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Remover" })).toHaveLength(2);
  });

  it("remove apenas o produto escolhido e atualiza o resumo", async () => {
    const user = userEvent.setup();
    const favorites = mockProducts.slice(0, 2);

    renderFavorites(favorites);

    const notebookRow = screen.getByRole("row", { name: /Notebook/ });
    await user.click(within(notebookRow).getByRole("button", { name: "Remover" }));

    expect(screen.queryByRole("cell", { name: /Notebook/ })).not.toBeInTheDocument();
    expect(screen.getByRole("cell", { name: /Smartphone/ })).toBeInTheDocument();
    expect(screen.getByText("Quantidade de produtos: 1")).toBeInTheDocument();
    expect(screen.getByText("Valor total: R$ 2207.08")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Remover" })).toHaveLength(1);
  });

  it("retorna ao estado vazio depois que o último favorito é removido", async () => {
    const user = userEvent.setup();

    renderFavorites([mockProducts[0]]);

    await user.click(screen.getByRole("button", { name: "Remover" }));

    expect(
      screen.getByText("Sua lista de favoritos está vazia."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.getByText("Quantidade de produtos: 0")).toBeInTheDocument();
    expect(screen.getByText("Valor total: R$ 0")).toBeInTheDocument();
  });
});
