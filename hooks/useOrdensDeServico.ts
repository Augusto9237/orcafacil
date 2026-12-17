'use client';
import { useState, useEffect } from 'react';
import { listarOrdensDeServico } from '@/actions/ordens-servico';
import { authClient } from '@/lib/auth-client';
import { useDataRefresh } from '@/lib/data-refresh';
import type { OrdemServico } from '@/types';

export function useOrdensDeServico() {
  const { data: session } = authClient.useSession();
  const usuarioId = session?.user?.id;
  const { version } = useDataRefresh();
  const [ordensDeServico, setOrdensDeServico] = useState<OrdemServico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!usuarioId) {
      setCarregando(false);
      setOrdensDeServico([]);
      return;
    }

    let ativo = true;
    setCarregando(true);

    listarOrdensDeServico(usuarioId)
      .then((dados) => {
        if (!ativo) return;
        setOrdensDeServico(dados);
        setErro(null);
      })
      .catch((err) => {
        if (!ativo) return;
        setErro(err.message);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [usuarioId, version]);

  return { ordensDeServico, carregando, erro };
}
