# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [3.1.2](https://github.com/MapColonies/dem-heights/compare/v3.1.1...v3.1.2) (2026-12-22)


### Bug Fixes

* add mclabels to the pod template ([#85](https://github.com/MapColonies/dem-heights/issues/85)) ([f7e73f2](https://github.com/MapColonies/dem-heights/commit/f7e73f2a217c72594e2a0dcfe089f80bbe6e68d9))
* answer /liveness when the URL has a query string ([#83](https://github.com/MapColonies/dem-heights/issues/83)) ([a7f6848](https://github.com/MapColonies/dem-heights/commit/a7f684842e578d818776adc170db192ad3c91624))


### Build System

* bump release-please-action to v5 ([#70](https://github.com/MapColonies/dem-heights/issues/70)) ([0bcbb15](https://github.com/MapColonies/dem-heights/commit/0bcbb1554597104c9f7b473ac720a4ec7165e397))
* upgrade husky to 9 and restore the git hooks ([#84](https://github.com/MapColonies/dem-heights/issues/84)) ([972fd2a](https://github.com/MapColonies/dem-heights/commit/972fd2abea905511308bea5098f39c27f0675497))

## [3.1.1](https://github.com/MapColonies/dem-heights/compare/v3.1.0...v3.1.1) (2026-10-27)


### Bug Fixes

* document 400 responses and all error codes in openapi3.yaml ([#60](https://github.com/MapColonies/dem-heights/issues/60)) ([8af2ef8](https://github.com/MapColonies/dem-heights/commit/8af2ef887cb6626082a5464869d4150c15d0e2e5))
* retry failed catalog sync with backoff ([#65](https://github.com/MapColonies/dem-heights/issues/65)) ([1f5425c](https://github.com/MapColonies/dem-heights/commit/1f5425ce73273761cc883c8bb0dbf65b27b5479c))
* return the containing pixel's height (nearest neighbour) ([#62](https://github.com/MapColonies/dem-heights/issues/62)) ([74446ca](https://github.com/MapColonies/dem-heights/commit/74446ca9869bb008ad5b641946e76d234fa93383))


### Code Refactoring

* import promise-pool from package root ([#69](https://github.com/MapColonies/dem-heights/issues/69)) ([ca7490e](https://github.com/MapColonies/dem-heights/commit/ca7490e25f2601186ed764f570948d42fa70e140))
* in-process catalog sync + concurrent provider opens (MAPCO-11560) ([#57](https://github.com/MapColonies/dem-heights/issues/57)) ([e427a8b](https://github.com/MapColonies/dem-heights/commit/e427a8b73e7de035ce2585ebe7cb6fe371a2a4ad))

## [3.1.0](https://github.com/MapColonies/dem-heights/compare/v3.0.4...v3.1.0) (2026-10-08)


### Features

* replace QMesh terrain engine with direct GeoTIFF/COG sampling (MAPCO-11560) ([#52](https://github.com/MapColonies/dem-heights/issues/52)) ([f88f245](https://github.com/MapColonies/dem-heights/commit/f88f24519ce221b73e1d657c0166010ef5084ce9))

## [3.0.4](https://github.com/MapColonies/dem-heights/compare/v3.0.3...v3.0.4) (2026-09-17)


### Helm Changes

* **deps:** bump nginx subchart 2.3.1 -&gt; 2.5.0 ([#55](https://github.com/MapColonies/dem-heights/issues/55)) ([23ab66f](https://github.com/MapColonies/dem-heights/commit/23ab66f96d976d26bd7308578be1189a72093a4f))

## [3.0.3](https://github.com/MapColonies/dem-heights/compare/v3.0.2...v3.0.3) (2026-09-10)


### Helm Changes

* **nginx:** update dependency chart version to 2.3.1 ([#53](https://github.com/MapColonies/dem-heights/issues/53)) ([01f04f6](https://github.com/MapColonies/dem-heights/commit/01f04f611493fea739711dc9d602d248acd7324a))

## [3.0.2](https://github.com/MapColonies/dem-heights/compare/v3.0.1...v3.0.2) (2026-08-13)


### Build System

* upgrade cesium to drop test fixtures from image ([#50](https://github.com/MapColonies/dem-heights/issues/50)) ([ce6e75d](https://github.com/MapColonies/dem-heights/commit/ce6e75d99fff545f34cf7647cd751bda0d61cd3e))

## [3.0.1](https://github.com/MapColonies/dem-heights/compare/v3.0.0...v3.0.1) (2026-08-04)


### Build System

* run container from dist so node-config resolves config dir ([#46](https://github.com/MapColonies/dem-heights/issues/46)) ([df12103](https://github.com/MapColonies/dem-heights/commit/df1210306a58f4874e01b239de1874f376560556))

## [3.0.0](https://github.com/MapColonies/dem-heights/compare/v2.2.1...v3.0.0) (2026-08-02)


### ⚠ BREAKING CHANGES

* /points no longer accepts or returns application/octet-stream (protobuf). Clients must use application/json.
* /points no longer accepts or returns application/octet-stream (protobuf). Clients must use application/json.

### Features

* remove protobuf support from /points endpoint ([#40](https://github.com/MapColonies/dem-heights/issues/40)) ([693cacc](https://github.com/MapColonies/dem-heights/commit/693cacc7d1ef28c813ee9f689fb300739488a786))


### Build System

* upgrade runtime image to Node 24 ([411ec6a](https://github.com/MapColonies/dem-heights/commit/411ec6a98f300c0b3746490c1ffcd589c3731360))
* use alpine base image ([#42](https://github.com/MapColonies/dem-heights/issues/42)) ([68c397f](https://github.com/MapColonies/dem-heights/commit/68c397f09d673a550fd658669adbbc48b7251605))


### Miscellaneous Chores

* upgrade to Node 24 ([#41](https://github.com/MapColonies/dem-heights/issues/41)) ([b0efd8c](https://github.com/MapColonies/dem-heights/commit/b0efd8c0a7bcab362fb052d1ecff8093b587391e))

## [2.2.1](https://github.com/MapColonies/dem-heights/compare/v2.2.0...v2.2.1) (2026-07-21)


### Bug Fixes

* **openapi:** correct productType example values ([#37](https://github.com/MapColonies/dem-heights/issues/37)) ([8f3a3ca](https://github.com/MapColonies/dem-heights/commit/8f3a3ca22953db7ad6d3c3e9629296fa57ad52df))


### Helm Changes

* **nginx:** update dependency version ([#34](https://github.com/MapColonies/dem-heights/issues/34)) ([9293c3c](https://github.com/MapColonies/dem-heights/commit/9293c3c03d7f76a3b6afbcc091c58c59b4328f1b))
* **values:** update partOf label to serving ([#36](https://github.com/MapColonies/dem-heights/issues/36)) ([73e495b](https://github.com/MapColonies/dem-heights/commit/73e495bc7a11b44bd5ab793d3ce255db6dde4898))

## [2.2.0](https://github.com/MapColonies/dem-heights/compare/v2.1.7...v2.2.0) (2026-03-04)


### Features

* migrate to opala (MAPCO-7171) ([#30](https://github.com/MapColonies/dem-heights/issues/30)) ([eb98973](https://github.com/MapColonies/dem-heights/commit/eb98973f0f735e6c457d3106e02d5328db70b84b))


### Bug Fixes

* artifacts ([73b1c39](https://github.com/MapColonies/dem-heights/commit/73b1c3981d76e02768b507866e939e9a824788c5))
* environment for umbrella ([f21ec69](https://github.com/MapColonies/dem-heights/commit/f21ec697da30ecf4c75c929f1541787c6ea1fc3a))

### [2.1.7](https://github.com/MapColonies/dem-heights/compare/v2.1.6...v2.1.7) (2024-02-06)

### [2.1.6](https://github.com/MapColonies/dem-heights/compare/v2.1.5...v2.1.6) (2024-02-06)


### Bug Fixes

* debug number ([d945cbb](https://github.com/MapColonies/dem-heights/commit/d945cbb4247153c63d2bb1f83f7325179fa9f1a2))

### [2.1.5](https://github.com/MapColonies/dem-heights/compare/v2.1.4...v2.1.5) (2024-02-06)


### Bug Fixes

* only number fields parsing ([7890a93](https://github.com/MapColonies/dem-heights/commit/7890a930175e0ff567c7a01175b74333e0a0ee00))

### [2.1.4](https://github.com/MapColonies/dem-heights/compare/v2.1.3...v2.1.4) (2024-02-06)


### Bug Fixes

* parse csw record to entity ([4b86331](https://github.com/MapColonies/dem-heights/commit/4b86331c7c576b48848f02676c0d5810e6b180bd))

### [2.1.3](https://github.com/MapColonies/dem-heights/compare/v2.1.2...v2.1.3) (2024-02-01)


### Bug Fixes

* eslint await ([495bebf](https://github.com/MapColonies/dem-heights/commit/495bebf132fbecd318392bae572debc4cf254d93))

### [2.1.2](https://github.com/MapColonies/dem-heights/compare/v2.1.1...v2.1.2) (2024-02-01)


### Bug Fixes

* resolve worker path ([77c135b](https://github.com/MapColonies/dem-heights/commit/77c135b268be47cf8b003d42efae39da901bf571))

## [2.1.0](https://github.com/MapColonies/dem-heights/compare/v2.0.4...v2.1.0) (2024-01-31)


### Features

* dynamic record from csw ([0a36db2](https://github.com/MapColonies/dem-heights/commit/0a36db2063c9ddc2dbabf29bb2e26538646bf31d))

### [2.0.4](https://github.com/MapColonies/dem-heights/compare/v2.0.3...v2.0.4) (2024-01-18)


### Bug Fixes

* openapi exmaples ([254e0b5](https://github.com/MapColonies/dem-heights/commit/254e0b5956af611497a0f11683486655a23de965))

### [2.0.3](https://github.com/MapColonies/dem-heights/compare/v2.0.2...v2.0.3) (2024-01-18)


### Bug Fixes

* cors ([3d2bd31](https://github.com/MapColonies/dem-heights/commit/3d2bd31bc0ba963e3c5319b261e503c47afb8e5f))
* dashboard ([7b6fb61](https://github.com/MapColonies/dem-heights/commit/7b6fb61abc23a578cbb3fbb070820d17852385c7))
* invalid log format when empty values for numeric fields ([ae122d3](https://github.com/MapColonies/dem-heights/commit/ae122d35aa8d111930a2f0dc48c0e3d4f56d69ca))
* update-date comparison ([9c64d46](https://github.com/MapColonies/dem-heights/commit/9c64d46c4d0a98c34afd4fbcbc12a4ce0330e213))

### [2.0.2](https://github.com/MapColonies/dem-heights/compare/v2.0.1...v2.0.2) (2023-11-01)


### Bug Fixes

* use x-client-id instead of x-sub ([2412e37](https://github.com/MapColonies/dem-heights/commit/2412e37d5a7e69842aaa4798fdce0e405167030f))

## [2.0.0](https://github.com/MapColonies/dem-heights/compare/v1.2.7...v2.0.0) (2023-10-29)


### ⚠ BREAKING CHANGES

* api changed to work with productid

### Features

* api changed to work with productid ([b1b936a](https://github.com/MapColonies/dem-heights/commit/b1b936acf3c5daec45c1ac7e9d5aeb4d88910b8d))
* dashboard ([0f88c14](https://github.com/MapColonies/dem-heights/commit/0f88c1457fe0a022b5f561376bf2949d129ff9e9))
* opentelemetry ([1bc1dfb](https://github.com/MapColonies/dem-heights/commit/1bc1dfbb00c5ae14a7687a7c74acb9aa28200a6e))
* productid for each point and products dictionary ([a954fba](https://github.com/MapColonies/dem-heights/commit/a954fba569a84367e67fd368df9c2d168f826f3d))
* using Hermon's new middleware ([0ce1706](https://github.com/MapColonies/dem-heights/commit/0ce1706df12a6e94f336c8f10697fc337aed2fd1))


### Bug Fixes

* 250 ([6d5e757](https://github.com/MapColonies/dem-heights/commit/6d5e7577f5865246cd5c8088c5e7b4250056383a))
* configmap ([5fe68ed](https://github.com/MapColonies/dem-heights/commit/5fe68edc70ae23c541f20a1dd78d5b4e292d50b3))
* dashboard ([d79fb90](https://github.com/MapColonies/dem-heights/commit/d79fb90295ec78cf40017336b22ea5dcb262e24c))
* double products nested object ([80f98c7](https://github.com/MapColonies/dem-heights/commit/80f98c743be799ddd3b3b080da07ae55c5f3a73c))
* ESLint ([a8ada87](https://github.com/MapColonies/dem-heights/commit/a8ada8755db821fb259021e8367352c4301e56bb))
* fix ([25123e0](https://github.com/MapColonies/dem-heights/commit/25123e0fc2e0bdd908bbc2a818e7cc3b77e9348d))
* fix ([ea33dd8](https://github.com/MapColonies/dem-heights/commit/ea33dd8e5141ca2c575fc56946a3757acd7b7d2a))
* fix ([93ec1ca](https://github.com/MapColonies/dem-heights/commit/93ec1ca40d300a8590cee5109967262ec979db86))
* fix ([f90db80](https://github.com/MapColonies/dem-heights/commit/f90db80a73df0bee8091dc9e5e79a17727e364ad))
* fix ([e0d3268](https://github.com/MapColonies/dem-heights/commit/e0d3268886e546a07d318b37c3e214f17fcbfe1d))
* histogram at higher level ([80ac6a4](https://github.com/MapColonies/dem-heights/commit/80ac6a44d6e306cf6da7c990edd4ad2ac9624cf4))
* ingress ([1770d7d](https://github.com/MapColonies/dem-heights/commit/1770d7d475fd97577a89513f327b023038738d03))
* prometheus ([00fcae9](https://github.com/MapColonies/dem-heights/commit/00fcae9afc95a546e7539f31a3da22cc12409bd9))
* revert back logger message ([04fb2ad](https://github.com/MapColonies/dem-heights/commit/04fb2ad41f485dee043856e497ff83d5c26d73fc))
* route path ([2801630](https://github.com/MapColonies/dem-heights/commit/28016305e4e906d5854620dbcfc09d90c0bab7a5))
* timeToResponse ([347aafc](https://github.com/MapColonies/dem-heights/commit/347aafcac5e8ea3a85f715cd65d28fd82acd7e01))
* tracing ([e07c942](https://github.com/MapColonies/dem-heights/commit/e07c942a92d91b42dac9d140372732a9196b4f5c))
* unit and integration tests ([bca3899](https://github.com/MapColonies/dem-heights/commit/bca38990e840e201159e3e83c7f1c0f7cc983d37))
* unnecessary counters ([8898ed4](https://github.com/MapColonies/dem-heights/commit/8898ed471b377f75c79474b6953bcedc96cb2eca))

### [1.2.7](https://github.com/MapColonies/dem-heights/compare/v1.2.6...v1.2.7) (2023-10-01)


### Bug Fixes

* coordinates conversion issue (MAPCO-3445) ([2e0f15e](https://github.com/MapColonies/dem-heights/commit/2e0f15e2695afabc1d87d113504328807fe467dc))
* log format for splunk ([5ce0f6a](https://github.com/MapColonies/dem-heights/commit/5ce0f6a8318dd5c667a8ba2d7bf3f2df6b11ee89))
* set upstream timeout value ([5aa5b6e](https://github.com/MapColonies/dem-heights/commit/5aa5b6e1fc34fc9d9240d28938149b2daa5bd2b5))
* sync with metzuda ([b4fdd9b](https://github.com/MapColonies/dem-heights/commit/b4fdd9b757914f15d3c26ec4c0ad28cceecf3d6b))
* tests and prettier ([0ef70ba](https://github.com/MapColonies/dem-heights/commit/0ef70ba89864ec823ee819e7cd7b5e07a7afdefc))
* upstream timeout ([bc7aee9](https://github.com/MapColonies/dem-heights/commit/bc7aee9c296fb36ec1f56e8c608c83fdf95c877a))

### [1.2.6](https://github.com/MapColonies/dem-heights/compare/v1.2.5...v1.2.6) (2023-08-10)


### Bug Fixes

* commas ([4eebdf2](https://github.com/MapColonies/dem-heights/commit/4eebdf272d7a5608b28ac6fe34d3f3c42368aec1))
* manually trigger clean up ([93dd60c](https://github.com/MapColonies/dem-heights/commit/93dd60c22a05949249bb51069811abe3bbeb9654))

### [1.2.5](https://github.com/MapColonies/dem-heights/compare/v1.2.4...v1.2.5) (2023-08-03)


### Bug Fixes

* add validation middleware ([c5bcd1d](https://github.com/MapColonies/dem-heights/commit/c5bcd1d9cb4d74a98803815e91475f6d262e130e))

### [1.2.4](https://github.com/MapColonies/dem-heights/compare/v1.2.3...v1.2.4) (2023-08-02)


### Bug Fixes

* limit points not request ([a494bcd](https://github.com/MapColonies/dem-heights/commit/a494bcd749127dcd52ac34846f1036383c2e2eb4))
* node port ([2c9f950](https://github.com/MapColonies/dem-heights/commit/2c9f950d28138fd8303dc459e246aca6b41fb444))
* tests ([de2e39c](https://github.com/MapColonies/dem-heights/commit/de2e39cd455f5b15de9cf948d6f0db241d5d0804))
* upstream logs ([64e6b1b](https://github.com/MapColonies/dem-heights/commit/64e6b1b93934d463286c73ec8df51df6e3d74dc1))

### [1.2.3](https://github.com/MapColonies/dem-heights/compare/v1.2.2...v1.2.3) (2023-07-23)


### Bug Fixes

* log point without terrain imp ([0b1877d](https://github.com/MapColonies/dem-heights/commit/0b1877d9ad33baf3ac8e7b60e71b032554967a7c))

### [1.2.2](https://github.com/MapColonies/dem-heights/compare/v1.2.1...v1.2.2) (2023-07-20)

### [1.2.1](https://github.com/MapColonies/dem-heights/compare/v1.2.0...v1.2.1) (2023-07-20)

## [1.2.0](https://github.com/MapColonies/dem-heights/compare/v1.1.1...v1.2.0) (2023-07-20)


### Features

* nginx ([15ce3d7](https://github.com/MapColonies/dem-heights/commit/15ce3d7bb4e81dede7057b5d3028ccd2107601ba))


### Bug Fixes

* deployment ([d280719](https://github.com/MapColonies/dem-heights/commit/d280719f8fa88b802a6f590b785eba12cd389ca5))
* missing log format file ([2754f3e](https://github.com/MapColonies/dem-heights/commit/2754f3e9bbc448b204325f6d8f38db1f8c93a1ce))
* nginx conf ([d0a1be5](https://github.com/MapColonies/dem-heights/commit/d0a1be5aed97f701ddd291095a80e1d125792c60))
* port ([1ec92b3](https://github.com/MapColonies/dem-heights/commit/1ec92b3e8f1d2cae663ce42ff33520c5328fb338))
* revert allowed headers ([2dc131e](https://github.com/MapColonies/dem-heights/commit/2dc131e25300e4a10810d0c7c25a39ba4ed1ac4f))
* service ([d6b9483](https://github.com/MapColonies/dem-heights/commit/d6b9483014e09a7a8e0d4fc962de661d85b0bc60))
* shorten path duplicated heights ([6422344](https://github.com/MapColonies/dem-heights/commit/64223448b06bc9225227fb3efdbde04b6891154b))

### [1.1.1](https://github.com/MapColonies/dem-heights/compare/v1.1.0...v1.1.1) (2023-07-18)


### Bug Fixes

* add mc-utils as dep ([5259133](https://github.com/MapColonies/dem-heights/commit/52591336fd5d1313a26c9b9c94136aa372d93d8d))

## 1.1.0 (2023-07-18)


### Features

* add data repo URL to README ([a73ed61](https://github.com/MapColonies/dem-heights/commit/a73ed61a18c6862deae7e77241b0c4b0a31f2701))
* add helper endpoints ([ca7b486](https://github.com/MapColonies/dem-heights/commit/ca7b4861196b19d08aa7cf8536a93de3b31760ed))
* add informative debug logs ([5e9f3aa](https://github.com/MapColonies/dem-heights/commit/5e9f3aaa8f553d1ffe757bd1e830452ed25f44ef))
* add max tiles per request config ([7d7b72f](https://github.com/MapColonies/dem-heights/commit/7d7b72f8045be91e8697fdfe0884b7382e2deda5))
* add relevant middlewares unit tests ([08e752c](https://github.com/MapColonies/dem-heights/commit/08e752c70495a020b2978f4757cbbfc89af4af47))
* add splunk index ([573ad07](https://github.com/MapColonies/dem-heights/commit/573ad07a492d8887547b2811035d9580d38957dd))
* attempting mock implementations for cesium ([c6db516](https://github.com/MapColonies/dem-heights/commit/c6db51688e7ecfec4033c842f60fec8fb611c997))
* dem terrain cache manager ([aff7c10](https://github.com/MapColonies/dem-heights/commit/aff7c1048a4f492582c2418b3530902f4f847b2c))
* final tweaks and features, partially works ([ce4fe75](https://github.com/MapColonies/dem-heights/commit/ce4fe75d4f45e4fc8bbf18d5f3130f309669a8b9))
* finishing integration tests ([ee1dc9d](https://github.com/MapColonies/dem-heights/commit/ee1dc9dd387d78c039061c0e238e6ab2afbb2183))
* kind of working version for basic get heights logic ([4b164b8](https://github.com/MapColonies/dem-heights/commit/4b164b8e101500bf5af17ae569b2de881bb2748c))
* polygon ([5a87b53](https://github.com/MapColonies/dem-heights/commit/5a87b53c52ff4bbfd2e30d462a6e463402f84ad3))
* prepare service for production - add tests (In Progress) ([f6d2783](https://github.com/MapColonies/dem-heights/commit/f6d278371c3dd6fd74fee394406dd11cfaae3ca5))
* pycsw & redis ([210b08c](https://github.com/MapColonies/dem-heights/commit/210b08c209d7fcf75345544dcf5b1c31f7c89773))
* start implementing logic, not working ([905e805](https://github.com/MapColonies/dem-heights/commit/905e805639d3b6829f80527fed34b79fd07e1081))
* start implementing protobuff compressions ([c8184bb](https://github.com/MapColonies/dem-heights/commit/c8184bb8eb8e2f690bb2d51e44585bf9b10f08b8))
* start implementing unit tests ([7ab08e2](https://github.com/MapColonies/dem-heights/commit/7ab08e21cfce89c97514a7d6590f24c363c15eb1))
* support protobuf binary requests as well ([f853581](https://github.com/MapColonies/dem-heights/commit/f85358166ea427ef5d48a8f64387d5308fa55f04))
* tests complete ([3111257](https://github.com/MapColonies/dem-heights/commit/311125776ebf909b49d2044d76a7fbd9f19db683))


### Bug Fixes

* add points number to logs ([6737495](https://github.com/MapColonies/dem-heights/commit/6737495be8ba619c2bd06f25c362c81e60de8a75))
* base service logic and dockerizations ([5830232](https://github.com/MapColonies/dem-heights/commit/58302326ad0132386154aaf39fca12ec2936ee1a))
* certificates ([e397d21](https://github.com/MapColonies/dem-heights/commit/e397d2153176ea8de8b28b4bd7dec7377ad20bf7))
* cesium mocking and basic tests works ([68050b0](https://github.com/MapColonies/dem-heights/commit/68050b038f229c5112ac58eae3e8eba18db1b261))
* common errors ([501551b](https://github.com/MapColonies/dem-heights/commit/501551b5b9efdd6c4e29ec5722f984cc90743aa2))
* domain ([a34739a](https://github.com/MapColonies/dem-heights/commit/a34739ae7247ebb10c104695e08d38bca583359b))
* fix ([57083be](https://github.com/MapColonies/dem-heights/commit/57083be25a8c5a3b44e662ebd87ab27ea512e28b))
* fix ([68e2740](https://github.com/MapColonies/dem-heights/commit/68e27403d9928e9b98184d7aa3cf555f2141fa01))
* fix ([4c1369a](https://github.com/MapColonies/dem-heights/commit/4c1369a27346c621caaccc1d6b64a1840e88d3ba))
* fix ([3d5168a](https://github.com/MapColonies/dem-heights/commit/3d5168a984bc633fca43d5d6ab704e5e33083c63))
* github PR workflow ([d8284be](https://github.com/MapColonies/dem-heights/commit/d8284beb4a5ecb4692170e586bfbd6f6528e390e))
* increase service upload limit ([c63edf2](https://github.com/MapColonies/dem-heights/commit/c63edf2dc1a2ead5eca3fe9a8c73551453032533))
* ingress ([8602820](https://github.com/MapColonies/dem-heights/commit/860282089420e293bfbb92e8d93c0093e9026e86))
* install with token ([5bb5a89](https://github.com/MapColonies/dem-heights/commit/5bb5a89dfc73a7cf450de0eb8343763d99e6fd7e))
* jwt secret ([9f2c7b4](https://github.com/MapColonies/dem-heights/commit/9f2c7b4f7b8cdf4bee30c02615592e3aa0be1ef4))
* lint and prettier errors ([038efc3](https://github.com/MapColonies/dem-heights/commit/038efc3b017243c55865263ae4e78000998d501f))
* logs ([9345ab6](https://github.com/MapColonies/dem-heights/commit/9345ab6f42706dcb87ae16fcf700eab5ae3f781e))
* logs ([dddaa13](https://github.com/MapColonies/dem-heights/commit/dddaa13b9c61fdd2338e604de47aba87ac5e70fd))
* not passing through from middleware bug ([96f66b4](https://github.com/MapColonies/dem-heights/commit/96f66b4af5d797d4b1fe3e2a9dc382c45e9817cd))
* number in config map ([5900dc1](https://github.com/MapColonies/dem-heights/commit/5900dc1f81f5afea4dd517bd69e32458ec9c835c))
* outside positions logs ([30e2aae](https://github.com/MapColonies/dem-heights/commit/30e2aae015878b60cf2e6288024ffa3e66633ef6))
* points and path ([b3a00e2](https://github.com/MapColonies/dem-heights/commit/b3a00e2617225317218e376696968d9df2ef67ab))
* polygon ([9494dde](https://github.com/MapColonies/dem-heights/commit/9494dde1c7c13e4ac4313c0874cbf130a1d45673))
* prettier ([d4a915b](https://github.com/MapColonies/dem-heights/commit/d4a915b005f749bf8771ab68963767a25f60e836))
* prevent empty array of positions and simpler debug logs ([2a38e6c](https://github.com/MapColonies/dem-heights/commit/2a38e6cd0088b4c761325af3bf100aba67776b4f))
* pycsw filter ([a59ebc0](https://github.com/MapColonies/dem-heights/commit/a59ebc0eb19984adcf5c35e6993630e761d1c8af))
* remove duplications from routes ([dc6c71e](https://github.com/MapColonies/dem-heights/commit/dc6c71e22906c53d00d64172de2aa206cea860e4))
* remove test specific logic ([0e40119](https://github.com/MapColonies/dem-heights/commit/0e401196bf0151a90ed2449eb815abc48eea0ee0))
* remove unnecessary node version for actions tests ([8f07fd0](https://github.com/MapColonies/dem-heights/commit/8f07fd04de76928501975ced6c6efb05938612b2))
* remove unwanted endpoints, moved to dem-heights-helpers ([2b0cd03](https://github.com/MapColonies/dem-heights/commit/2b0cd035063684caa73f4655da95892e40b5e90b))
* request context obj instead reqid property ([6c1918f](https://github.com/MapColonies/dem-heights/commit/6c1918f1e79b54a706f930065a1c32981f52f956))
* resources ([f19b63e](https://github.com/MapColonies/dem-heights/commit/f19b63e5cebbbd36145790c638dd59408c793fe5))
* revert ([a6dab16](https://github.com/MapColonies/dem-heights/commit/a6dab16281d5ebf3ecdfe06979f075ccaa3adcb4))
* revert ([927b7e3](https://github.com/MapColonies/dem-heights/commit/927b7e3ccddf8160dff4dc15a3ee02e720cc4dfe))
* service ([38aaf10](https://github.com/MapColonies/dem-heights/commit/38aaf1083136b1f8a91985a64d09528419b86b94))
* srtm100 footprint ([76fd5d8](https://github.com/MapColonies/dem-heights/commit/76fd5d8bcc543d8c81a3f3ab3ecc22ff787cd8b8))
* swagger to support jwt token ([da85c43](https://github.com/MapColonies/dem-heights/commit/da85c432d2ec05b513a7bc672e678df2f23a6d75))
* sync with metzuda ([0793a9c](https://github.com/MapColonies/dem-heights/commit/0793a9c803e00720fec3428619938b939f1bad1a))
* update image tag ([f786a50](https://github.com/MapColonies/dem-heights/commit/f786a503723281e202f6519f4b2081a57bdd4eb3))
* use token ([c499397](https://github.com/MapColonies/dem-heights/commit/c49939792a4405bda630ac5c186fe13a25aa4222))
