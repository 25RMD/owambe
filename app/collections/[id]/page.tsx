import ItemDetail from '@/components/ItemDetail';

// We'd normally fetch data based on params.id
export default async function CollectionDetailPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;

    // Mocking the specific data pass down
    return (
        <ItemDetail id={id} />
    );
}
