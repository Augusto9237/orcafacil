'use client';
import { useState, useEffect } from 'react';
import { listarClientes } from '@/actions/clientes';
import { authClient } from '@/lib/auth-client';
import { useDataRefresh } from '@/lib/data-refresh';
import type { Cliente } from '@/types';

export function useClientes() {
  const { data: session } = authClient.useSession();
  const usuarioId = session?.user?.id;
  const { version } = useDataRefresh();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!usuarioId) {
      setCarregando(false);
      setClientes([]);
      return;
    }

    let ativo = true;
    setCarregando(true);

    listarClientes(usuarioId)
      .then((dados) => {
        if (!ativo) return;
        setClientes(dados);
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

  return { clientes, carregando, erro };
}
