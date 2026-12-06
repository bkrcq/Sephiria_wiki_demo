import type { ComponentProps, ElementType } from 'react'
import { AnvilUpgradeExplorer } from '@/components/anvil-upgrade-explorer'

type MDXComponents = Record<string, ElementType>

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    table: (props: ComponentProps<'table'>) => <table className="data-table" {...props} />,
    AnvilUpgradeExplorer,
    ...components,
  }
}
