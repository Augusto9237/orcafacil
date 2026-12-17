'use client';
import { useState, useEffect } from 'react';
import { listarServicos } from '@/actions/servicos';
import { authClient } from '@/lib/auth-client';
import { useDataRefresh } from '@/lib/data-refresh';
import type { Servico } from '@/types';

export function useServicos() {
  const { data: session } = authClient.useSession();
  const usuarioId = session?.user?.id;
  const { version } = useDataRefresh();
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!usuarioId) {
      setCarregando(false);
      setServicos([]);
      return;
    }

    let ativo = true;
    setCarregando(true);

    listarServicos(usuarioId)
      .then((dados) => {
        if (!ativo) return;
        setServicos(dados);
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

  return { servicos, carregando, erro };
}
