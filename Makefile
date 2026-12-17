.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1189 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1189 demo
grafico:
	./bin/ara1189 grafico assets/grafico.svg
serve:
	./bin/ara1189 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1189 grafico /tmp/ara1189-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1189-grafico-check.svg
	./bin/ara1189 demo > /dev/null
	./bin/ara1189 plan exemplo/plano.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
