import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  const response = await admin.graphql(`
      query {
        shop {
          name
        }
      }
    `);

  return await response.json();
};


export default function Index() {
  const { data } = useLoaderData<typeof loader>();

  return (
    <s-page heading="Product Notes App">
      <s-section heading="Notes">
        <s-paragraph>
          These are the notes for {data?.shop?.name}
        </s-paragraph>
      </s-section>
    </s-page>
  );
}


