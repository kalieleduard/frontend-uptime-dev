import BigNumbers from '@/components/bigNumbers';
import TableCommonDemo from '@/components/maintenanceTable';
import Page from '@/components/templates/Page';

export default function PreventiveMaintenance() {
  return (
    <Page>
      <div>
        <BigNumbers />
        <div style={{ marginTop: 50 }}>
          <TableCommonDemo viewType={'VIEW_TYPE_MULTI_CARDS'} />
        </div>
      </div>
    </Page>
  );
}
