export type ITagItem = {
    id: string,
    name: { [key: string]: string },
    slug: string,
    type: null,
    order_column: number,
    // created_at: 2024-03-28T19:57:51.000000Z,
    // updated_at: 2024-03-28T19:57:51.000000Z,
    pivot: {
        taggable_type: string,
        taggable_id: string,
        tag_id: string
    }
}