import { getBook } from "@/lib/data-service";
import { notFound } from "next/navigation";
import RunPlayer from "@/components/run/run-player";

export default async function RunPage({ params }: { params: { id: string } }) {
    const book = await getBook(params.id);

    if (!book) {
        notFound();
    }

    return (
        <RunPlayer book={book} />
    )
}
