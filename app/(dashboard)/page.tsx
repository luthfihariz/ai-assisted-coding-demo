import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductsTable } from './products-table';
import { getProducts } from '@/lib/db';
import { AddProductDialog } from './add-product-dialog';

export default async function ProductsPage(props: {
  searchParams: Promise<{ q: string; offset: string }>;
}) {
  const searchParams = await props.searchParams;
  const search = searchParams.q ?? '';
  const offset = searchParams.offset ?? 0;
  const { products, newOffset, totalProducts } = await getProducts(
    search,
    Number(offset)
  );

  return (
    <>
      <div className="flex items-center">
        <div className="ml-auto flex items-center gap-2">
          <AddProductDialog />
        </div>
      </div>
      <ProductsTable
        products={products}
        offset={Number(offset)}
        totalProducts={totalProducts}
        hasNextPage={newOffset !== null}
      />
    </>
  );
}
