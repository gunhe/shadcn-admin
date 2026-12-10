import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, UserX, UserCheck, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type User } from '../data/schema'
import { UsersMultiDeleteDialog } from './users-multi-delete-dialog'

type DataTableBulkActionsProps<TData> = {
  table: Table<TData>
}

export function DataTableBulkActions<TData>({
  table,
}: DataTableBulkActionsProps<TData>) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const { t } = useTranslation('users')
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedUsers = selectedRows.map((row) => row.original as User)
    toast.promise(sleep(2000), {
      loading: status === 'active' ? t('activating') : t('deactivating'),
      success: () => {
        table.resetRowSelection()
        return t(status === 'active' ? 'activated' : 'deactivated', {
          count: selectedUsers.length,
        })
      },
      error: status === 'active' ? t('activateError') : t('deactivateError'),
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedUsers = selectedRows.map((row) => row.original as User)
    toast.promise(sleep(2000), {
      loading: t('inviting'),
      success: () => {
        table.resetRowSelection()
        return t('invited', { count: selectedUsers.length })
      },
      error: t('inviteError'),
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='user'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label={t('bulkInvite')}
              title={t('bulkInvite')}
            >
              <Mail />
              <span className='sr-only'>{t('bulkInvite')}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t('bulkInvite')}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label={t('bulkActivate')}
              title={t('bulkActivate')}
            >
              <UserCheck />
              <span className='sr-only'>{t('bulkActivate')}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t('bulkActivate')}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label={t('bulkDeactivate')}
              title={t('bulkDeactivate')}
            >
              <UserX />
              <span className='sr-only'>{t('bulkDeactivate')}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t('bulkDeactivate')}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label={t('bulkDelete')}
              title={t('bulkDelete')}
            >
              <Trash2 />
              <span className='sr-only'>{t('bulkDelete')}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{t('bulkDelete')}</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <UsersMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
