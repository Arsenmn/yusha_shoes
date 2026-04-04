"use client"

import * as React from 'react'
import type { ItemInstance } from '@headless-tree/core'
import { ChevronDownIcon } from 'lucide-react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

interface TreeContextValue<T = any> {
  indent: number
  currentItem?: ItemInstance<T>
  tree?: {
    getContainerProps?: () => React.HTMLAttributes<HTMLDivElement>
    getDragLineStyle?: () => React.CSSProperties
  }
}

const TreeContext = React.createContext<TreeContextValue>({
  indent: 20,
  currentItem: undefined,
  tree: undefined,
})

function useTreeContext<T = any>() {
  return React.useContext(TreeContext) as TreeContextValue<T>
}

interface TreeProps extends React.HTMLAttributes<HTMLDivElement> {
  indent?: number
  tree?: TreeContextValue['tree']
}

function Tree({ indent = 20, tree, className, ...props }: TreeProps) {
  const containerProps =
    tree && typeof tree.getContainerProps === 'function'
      ? tree.getContainerProps()
      : {}
  const mergedProps = { ...props, ...containerProps }
  const { style: propStyle, ...otherProps } = mergedProps

  return (
    <TreeContext.Provider value={{ indent, tree }}>
      <div
        data-slot="tree"
        style={{
          ...propStyle,
          ['--tree-indent' as string]: `${indent}px`,
        }}
        className={cn('flex flex-col', className)}
        {...otherProps}
      />
    </TreeContext.Provider>
  )
}

interface TreeItemProps<T = any>
  extends React.HTMLAttributes<HTMLButtonElement> {
  item: ItemInstance<T>
  asChild?: boolean
}

function TreeItem<T = any>({
  item,
  className,
  asChild,
  children,
  ...props
}: TreeItemProps<T>) {
  const { indent } = useTreeContext<T>()
  const itemProps = typeof item.getProps === 'function' ? item.getProps() : {}
  const mergedProps = { ...props, ...itemProps }
  const { style: propStyle, ...otherProps } = mergedProps
  const Comp = asChild ? Slot : 'button'

  return (
    <TreeContext.Provider value={{ indent, currentItem: item }}>
      <Comp
        data-slot="tree-item"
        style={{
          ...propStyle,
          paddingInlineStart: `${item.getItemMeta().level * indent}px`,
        }}
        className={cn(
          'z-10 select-none focus:z-20 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
          className,
        )}
        data-folder={typeof item.isFolder === 'function' ? item.isFolder() : undefined}
        data-selected={typeof item.isSelected === 'function' ? item.isSelected() : undefined}
        data-drag-target={
          typeof item.isDragTarget === 'function' ? item.isDragTarget() : undefined
        }
        data-search-match={
          typeof item.isMatchingSearch === 'function'
            ? item.isMatchingSearch()
            : undefined
        }
        aria-expanded={item.isExpanded()}
        {...otherProps}
      >
        {children}
      </Comp>
    </TreeContext.Provider>
  )
}

interface TreeItemLabelProps<T = any>
  extends React.HTMLAttributes<HTMLSpanElement> {
  item?: ItemInstance<T>
}

function TreeItemLabel<T = any>({
  item: propItem,
  children,
  className,
  ...props
}: TreeItemLabelProps<T>) {
  const { currentItem } = useTreeContext<T>()
  const item = propItem || currentItem

  if (!item) {
    return null
  }

  return (
    <span
      data-slot="tree-item-label"
      className={cn(
        'flex items-center gap-1 rounded-sm px-2 py-1.5 text-sm transition-colors',
        'bg-background hover:bg-accent',
        className,
      )}
      {...props}
    >
      {item.isFolder() ? (
        <ChevronDownIcon
          className={cn(
            'size-4 text-muted-foreground transition-transform',
            !item.isExpanded() && '-rotate-90',
          )}
        />
      ) : null}
      {children ||
        (typeof item.getItemName === 'function' ? item.getItemName() : null)}
    </span>
  )
}

function TreeDragLine({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { tree } = useTreeContext()

  if (!tree || typeof tree.getDragLineStyle !== 'function') {
    return null
  }

  const dragLine = tree.getDragLineStyle()

  return (
    <div
      style={dragLine}
      className={cn(
        'absolute z-30 -mt-px h-0.5 bg-primary before:absolute before:-top-[3px] before:left-0 before:size-2 before:rounded-full before:border-2 before:border-primary before:bg-background',
        className,
      )}
      {...props}
    />
  )
}

export { Tree, TreeItem, TreeItemLabel, TreeDragLine }
