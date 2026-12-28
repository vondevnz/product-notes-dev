import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  const response = await admin.graphql(`#graphql
      query getProducts {
        products (first: 10, sortKey: CREATED_AT, reverse: true) {
          nodes {
            id
            title
            featuredMedia {
              preview {
                image {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    `);

  const json = await response.json();

  return { products: json?.data?.products?.nodes ?? [] };
};


export default function ProductNote() {
  const { products } = useLoaderData<typeof loader>();

  return (
    <s-page heading="Product Notes App">
      <s-section heading="First 10 Products">
        {products?.map((product) => {
          const image = product.featuredMedia?.preview?.image;

          return (
            <s-stack key={product.id} direction="inline" gap="base" alignItems="center">
              {image && (
                <s-thumbnail src={image.url} alt={image.altText || product.title} />
              )}
              <s-text>{product.title}</s-text>
            </s-stack>
          );
        })}
      </s-section>
    </s-page>
  );
}


