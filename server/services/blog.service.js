import blogRepository from "../repositories/blog.repository.js";
import normalizeBlog from "../normalizers/blog.normalizer.js";

import { createCrudService } from "../factories/service.factory.js";

export default createCrudService({
    repository: blogRepository,
    entityName: "Blog",
    normalize: normalizeBlog,
});