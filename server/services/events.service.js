import { createCrudService } from "../factories/service.factory.js";
import eventsRepository from "../repositories/events.repository.js";


const normalize = (data) => ( {

        title: data.title?.trim(),
        venue: data.venue?.trim(),

        day_label: data.day_label?.trim() || null,

        time_label: data.time_label?.trim() || null,

        status: data.status?.trim() || null,
        btn_text: data.btn_text?.trim() || null,

        meta: data.meta?.trim() || null,

        freq_label: data.freq_label?.trim() || null,

        loc_short: data.loc_short?.trim() || null,
        event_date: data.event_date?.trim() || null,

        visible:
            data.visible === undefined
                ? true
                : data.visible,

        sort_order:
            Number(data.sort_order) || 0,

    }
);

export default createCrudService({
    repository: eventsRepository,
    entityName: "Events",
    normalize
});