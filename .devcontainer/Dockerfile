FROM node:18-bullseye

# Create app directory
WORKDIR /workspace

# Ensure permissions for the node user that exists in the base image
RUN chown -R node:node /workspace

USER node

CMD ["sleep","infinity"]
