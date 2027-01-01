# Preferable for Linux and MacOS
# Windows Configuration: https://www.tilburgsciencehub.com/topics/automation/automation-tools/makefiles/make/#installation

include Makefile.tools

GITVERSION := .bin/gitversion
NPM_INSTALL := $(if $(CI),npm ci,npm install)

.PHONY: npm-setup
npm-setup:
	$(NPM_INSTALL)

.PHONY: tools
tools: .bin/gitversion

.PHONY: init
init: tools npm-setup

.PHONY: dev
dev: init
	npm run dev

.PHONY: start
start: dev

.PHONY: build
build:
	npm run build

.PHONY: fmt
fmt:
	npm run format

.PHONY: fmt-check
fmt-check: fmt
	@git diff --exit-code . || \
		(echo "Error: The Node.js/Express.js + TS code is not properly formatted. Run 'make fmt' and commit the changes." && exit 1)

.PHONY: lint
lint:
	npm run lint

.PHONY: test
test:
	npm run test:ci

.PHONY: promote
promote: tools
	$(GITVERSION) --prefix v bump auto

.PHONY: clean
clean:
	-rm -rf .bin/
	-rm -rf dist/
	-rm -rf node_modules/
	-rm -rf tests/coverage/
