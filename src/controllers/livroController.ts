import { Request, Response } from "express";
import LivroRepository from "../repositories/livroRepository";
import { Livro } from "../model/livro";

class LivroController {
  repository = LivroRepository;

  createLivro = async (req: Request, res: Response) => {
    try {
      const livro: Livro = req.body;

      // Validação básica
      if (!livro.titulo || !livro.autor || !livro.isbn || !livro.anoPublicacao) {
        return res.status(400).json({ message: "Todos os campos obrigatórios devem ser preenchidos" });
      }

      console.log("Criando livro:", livro);
      const novoLivro = await this.repository.createLivro(livro);
      res.status(201).json(novoLivro);
    } catch (error: any) {
      console.error("Erro ao criar livro:", error);
      res.status(500).json({ message: error.message });
    }
  };

  getAllLivros = async (_req: Request, res: Response) => {
    try {
      const livros = await this.repository.getAllLivro();
      res.status(200).json(livros);
    } catch (error: any) {
      console.error("Erro ao buscar livros:", error);
      res.status(500).json({ message: error.message });
    }
  };

  getLivroById = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const livro = await this.repository.getLivroById(id);
      if (!livro) return res.status(404).json({ message: "Livro não encontrado" });
      res.status(200).json(livro);
    } catch (error: any) {
      console.error("Erro ao buscar livro por ID:", error);
      res.status(500).json({ message: error.message });
    }
  };

  updateLivro = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const livroExistente = await this.repository.getLivroById(id);
      if (!livroExistente) return res.status(404).json({ message: "Livro não encontrado" });

      const dadosAtualizados = { ...livroExistente, ...req.body } as Livro;
      console.log("Atualizando livro:", dadosAtualizados);
      await this.repository.updateLivro(dadosAtualizados);

      res.status(200).json(dadosAtualizados);
    } catch (error: any) {
      console.error("Erro ao atualizar livro:", error);
      res.status(500).json({ message: error.message });
    }
  };

  deleteLivro = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const livro = await this.repository.getLivroById(id);
      if (!livro) return res.status(404).json({ message: "Livro não encontrado" });

      console.log("Deletando livro:", id);
      await this.repository.deleteLivro(id);
      res.status(200).json({ message: "Livro excluído com sucesso" });
    } catch (error: any) {
      console.error("Erro ao deletar livro:", error);
      res.status(500).json({ message: error.message });
    }
  };

  deleteAllLivros = async (_req: Request, res: Response) => {
    try {
      const livros = await this.repository.getAllLivro();
      for (const livro of livros) {
        await this.repository.deleteLivro(livro.id);
      }
      console.log("Todos os livros excluídos");
      res.status(200).json({ message: "Todos os livros foram excluídos" });
    } catch (error: any) {
      console.error("Erro ao deletar todos os livros:", error);
      res.status(500).json({ message: error.message });
    }
  };
}

export default LivroController;
