import Alert from '@/components/Alert'

export default function SampleNotice({ source }) {
  if (source === 'database') {
    return (
      <Alert type="important">
        These rows came from the database named by DB_HOST. The queries read
        workshop_clients and workshop_invoices, which are course tables.
      </Alert>
    )
  }

  return (
    <Alert type="success">
      Sample data. DB_HOST is unset, so this screen did not open a database
      connection.
    </Alert>
  )
}
