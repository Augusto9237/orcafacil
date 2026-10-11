'use client';

import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { atualizarUsuario, garantirUsuario } from '@/actions/usuarios';
import { toast } from 'sonner';
import type { Usuario } from '@/types';

export function usePerfil() {
  const { data: session, isPending } = authClient.useSession();
  const usuario = session?.user ?? null;
  const [perfil, setPerfil] = useState<Usuario | null>(null);
  const [sincronizando, setSincronizando] = useState(false);

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      if (!usuario) {
        setPerfil(null);
        setSincronizando(false);
        return;
      }

      setSincronizando(true);
      try {
        const perfilAtual = await garantirUsuario({
          id: usuario.id,
          nome: usuario.name || 'Usuário Sem Nome',
          email: usuario.email || '',
        });
        if (!cancelado) {
          setPerfil(perfilAtual);
        }
      } catch (error) {
        console.error('Erro ao carregar perfil: ', error);
        if (!cancelado) {
          setPerfil(null);
        }
      } finally {
        if (!cancelado) {
          setSincronizando(false);
        }
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
  }, [usuario?.id, usuario?.name, usuario?.email]);

  const atualizarPerfil = async (dados: Partial<Usuario>) => {
    if (!usuario) {
      toast.error('Você precisa estar logado para atualizar as configurações');
      return;
    }
    try {
      const resultado = await atualizarUsuario(usuario.id, dados);
      if (resultado.ok === false) {
        toast.error(resultado.error);
        return;
      }
      setPerfil(resultado.data);
      toast.success('Configurações salvas com sucesso!');
    } catch (error: unknown) {
      console.error('Erro ao atualizar configurações:', error);
      const message = error instanceof Error ? error.message : 'Erro desconhecido';
      toast.error('Erro ao salvar configurações: ' + message);
    }
  };

  return {
    perfil,
    carregando: isPending || sincronizando,
    atualizarPerfil,
  };
}
