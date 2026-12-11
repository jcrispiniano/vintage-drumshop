type Page<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>

/**
 * O Supabase devolve no máximo 1000 linhas por consulta (limite do servidor) e corta o resto sem avisar.
 * Com mais de 1000 produtos, o admin perdia os mais antigos (a maioria dos pratos). Aqui a busca vai em
 * páginas até vir uma vazia. `page(from, to)` monta a consulta com `.range(from, to)`; a ordem dela precisa
 * terminar numa coluna única (ex.: id) para nenhuma linha repetir ou sumir entre uma página e outra.
 */
export async function fetchAllRows<T>(page: (from: number, to: number) => Page<T>, pageSize = 1000) {
  const rows: T[] = []
  for (;;) {
    const { data, error } = await page(rows.length, rows.length + pageSize - 1)
    if (error) return { data: null, error }
    // Avança pelo que veio, não pelo tamanho pedido: se o servidor limitar a menos, nada fica para trás
    if (!data?.length) return { data: rows, error: null }
    rows.push(...data)
  }
}
