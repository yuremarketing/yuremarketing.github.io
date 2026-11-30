import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { About } from './About';

const RESUME_FIXTURE = {
  fullName: 'Yure Mark Espíndola da Silva',
  title: 'AI Engineer & Full Stack Developer',
  location: 'Brasília – DF',
  availability: 'Disponível para novas oportunidades',
  summary: 'Resumo profissional de teste.',
  links: {
    linkedin: 'https://www.linkedin.com/in/yuremark',
    github: 'https://github.com/yuremarketing',
    whatsapp: 'https://wa.me/5561994085093',
    whatsappDisplay: '+55 61 99408-5093',
    email: 'yure.mark@gmail.com',
  },
  skills: [{ category: 'Backend', items: ['Node.js', 'Deno'] }],
  experience: [
    {
      role: 'Analista de Sustentação de TI',
      company: 'DAT Tecnologia',
      period: null,
      highlights: ['Sustentação operacional de plataformas em produção.'],
    },
  ],
  education: [{ institution: 'UNIFIEO', degree: 'Graduação em ADS', year: '2023' }],
  certifications: [{ name: 'ITIL® 4 Foundation', year: '2024' }],
};

describe('About (Issue #33 — Currículo público em /about)', () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  it('busca /resume.json e renderiza perfil, experiência, stack e formação com os links corretos', async () => {
    fetchSpy.mockResolvedValueOnce({
      ok: true,
      json: async () => RESUME_FIXTURE,
    });

    render(<About />);

    expect(screen.getByRole('heading', { name: /01\.\s*sobre_mim\(\)/i })).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith('/resume.json');

    await waitFor(() => {
      expect(screen.getByText('Yure Mark Espíndola da Silva')).toBeInTheDocument();
    });

    expect(screen.getByText('AI Engineer & Full Stack Developer')).toBeInTheDocument();
    expect(screen.getByText(/Analista de Sustentação de TI/)).toBeInTheDocument();
    expect(screen.getByText('DAT Tecnologia')).toBeInTheDocument();
    expect(screen.getByText(/Graduação em ADS/)).toBeInTheDocument();

    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/yuremark');
    expect(linkedinLink).toHaveAttribute('target', '_blank');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

    const printButton = screen.getByRole('button', { name: /Baixar \/ Imprimir CV/i });
    expect(printButton).toBeInTheDocument();
  });

  it('mostra mensagem de erro com canais de contato quando o fetch falha', async () => {
    fetchSpy.mockResolvedValueOnce({ ok: false, status: 500 });

    render(<About />);

    await waitFor(() => {
      expect(screen.getByText(/Não consegui carregar o currículo agora/i)).toBeInTheDocument();
    });

    const whatsappLink = screen.getByRole('link', { name: /WhatsApp/i });
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/5561994085093');
  });
});
